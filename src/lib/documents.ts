/**
 * Official-letterhead document generator (server only).
 * Produces A4 .docx files for letters, quotations, proposals, purchase orders
 * and general correspondence using the company stationery layout.
 */
import fs from "node:fs";
import path from "node:path";
import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  Header,
  ImageRun,
  Packer,
  PageNumber,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
  VerticalAlign,
  WidthType,
  convertMillimetersToTwip,
} from "docx";
import { letterheadConfig, type LetterheadTemplate } from "@/lib/letterhead";
import type { DocumentRequest } from "@/lib/validation";

type Settings = Record<string, string>;

const mm = convertMillimetersToTwip;
const c = letterheadConfig;

function logoRun(): ImageRun | null {
  const p = path.join(process.cwd(), c.logo.path);
  if (!fs.existsSync(p)) return null;
  const type = p.endsWith(".jpg") || p.endsWith(".jpeg") ? "jpg" : "png";
  return new ImageRun({
    type,
    data: fs.readFileSync(p),
    transformation: { width: c.logo.widthPx, height: c.logo.heightPx },
    altText: { title: "Logo", description: "Company logo", name: "logo" },
  });
}

function blueRule(thicknessPt = c.header.ruleThicknessPt) {
  return new Paragraph({
    spacing: { before: 60, after: 120 },
    border: { bottom: { style: BorderStyle.SINGLE, size: thicknessPt * 8, color: c.colors.blue, space: 1 } },
    children: [],
  });
}

function buildHeader(s: Settings) {
  const logo = logoRun();
  const line = (text: string, opts: { bold?: boolean; color?: string; size?: number } = {}) =>
    new Paragraph({ alignment: AlignmentType.RIGHT, spacing: { after: 0 }, children: [new TextRun({ text, bold: opts.bold, color: opts.color ?? c.colors.navy, size: opts.size ?? 16, font: c.fonts.body })] });
  const tel = [s.phone ? `Tel: ${s.phone}` : "", s.mobile ? `Mob: ${s.mobile}` : ""].filter(Boolean).join(" · ");
  const reg = [s.crNumber ? `CR No. ${s.crNumber}` : "", s.vatNumber ? `VAT No. ${s.vatNumber}` : ""].filter(Boolean).join(" · ");
  const right: Paragraph[] = [
    line(s.companyName, { bold: true, color: c.colors.blue, size: 20 }),
    line(s.address || "Abu Dhabi"),
    ...(tel ? [line(tel)] : []),
    line([s.email, s.website].filter(Boolean).join(" · ")),
    ...(reg ? [line(reg, { color: c.colors.grey })] : []),
  ];
  const table = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: noBorders,
    rows: [
      new TableRow({
        children: [
          new TableCell({ width: { size: 45, type: WidthType.PERCENTAGE }, borders: noBorders, children: [new Paragraph({ children: logo ? [logo] : [new TextRun({ text: s.companyName, bold: true, color: c.colors.blue, size: 26 })] })] }),
          new TableCell({ width: { size: 55, type: WidthType.PERCENTAGE }, borders: noBorders, verticalAlign: VerticalAlign.CENTER, children: right }),
        ],
      }),
    ],
  });
  return new Header({ children: [table, blueRule()] });
}

function buildFooter(s: Settings) {
  const strip = [s.address || "Abu Dhabi, United Arab Emirates", s.phone || s.mobile || "", s.website].filter(Boolean).join("  |  ");
  return new Footer({
    children: [
      blueRule(0.75),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 40 }, children: [new TextRun({ text: c.header.tagline, bold: true, color: c.colors.blue, size: 16, characterSpacing: 40, font: c.fonts.body })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 40 }, children: [new TextRun({ text: strip, size: 16, color: c.colors.navy, font: c.fonts.body })] }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ children: ["Page ", PageNumber.CURRENT, " of ", PageNumber.TOTAL_PAGES], size: 14, color: c.colors.grey })],
      }),
    ],
  });
}

const noBorders = {
  top: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
  bottom: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
  left: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
  right: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
};

const thin = { style: BorderStyle.SINGLE, size: 4, color: "C7D2E0" };
const cellBorders = { top: thin, bottom: thin, left: thin, right: thin };

function p(text: string, opts: { bold?: boolean; color?: string; size?: number; after?: number; align?: (typeof AlignmentType)[keyof typeof AlignmentType] } = {}) {
  return new Paragraph({
    alignment: opts.align,
    spacing: { after: opts.after ?? 120, line: 300 },
    children: [new TextRun({ text, bold: opts.bold, color: opts.color, size: opts.size ?? c.fonts.bodySizePt * 2, font: c.fonts.body })],
  });
}

function paragraphsFromBody(body: string) {
  return body
    .split(/\r?\n/)
    .map((line) => p(line.length ? line : " "));
}

function fmt(n: number, currency: string) {
  return `${currency} ${n.toLocaleString("en-AE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function lineItemsTable(req: DocumentRequest) {
  const items = req.lineItems ?? [];
  const cur = req.currency || "AED";
  const head = ["#", "Description", "Qty", "Unit", "Rate", "Amount"];
  const widths = [5, 41, 8, 8, 18, 20];
  const headRow = new TableRow({
    tableHeader: true,
    children: head.map(
      (h, i) =>
        new TableCell({
          width: { size: widths[i], type: WidthType.PERCENTAGE },
          borders: cellBorders,
          shading: { fill: c.colors.blue },
          children: [new Paragraph({ alignment: i > 1 ? AlignmentType.RIGHT : AlignmentType.LEFT, children: [new TextRun({ text: h, bold: true, color: "FFFFFF", size: 20 })] })],
        })
    ),
  });
  let subtotal = 0;
  const rows = items.map((it, idx) => {
    const amount = it.qty * it.rate;
    subtotal += amount;
    const cells = [String(idx + 1), it.description, String(it.qty), it.unit, fmt(it.rate, cur), fmt(amount, cur)];
    return new TableRow({
      children: cells.map(
        (v, i) =>
          new TableCell({
            width: { size: widths[i], type: WidthType.PERCENTAGE },
            borders: cellBorders,
            children: [new Paragraph({ alignment: i > 1 ? AlignmentType.RIGHT : AlignmentType.LEFT, children: [new TextRun({ text: v, size: 20 })] })],
          })
      ),
    });
  });
  const vat = (subtotal * (req.vatPercent ?? 5)) / 100;
  const totals = [
    ["Subtotal", fmt(subtotal, cur)],
    [`VAT ${req.vatPercent ?? 5}%`, fmt(vat, cur)],
    ["Total", fmt(subtotal + vat, cur)],
  ].map(
    ([label, value], i) =>
      new TableRow({
        children: [
          new TableCell({ columnSpan: 5, width: { size: 80, type: WidthType.PERCENTAGE }, borders: cellBorders, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: label, bold: i === 2, size: 20 })] })] }),
          new TableCell({ width: { size: 20, type: WidthType.PERCENTAGE }, borders: cellBorders, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: value, bold: i === 2, size: 20 })] })] }),
        ],
      })
  );
  return new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, columnWidths: widths.map((w) => Math.round((w / 100) * 9400)), rows: [headRow, ...rows, ...totals] });
}

export async function generateDocument(req: DocumentRequest, settings: Settings): Promise<Buffer> {
  const tpl = c.templates[req.template as LetterheadTemplate];
  const date = req.date ? new Date(req.date) : new Date();
  const dateStr = date.toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" });

  const body: (Paragraph | Table)[] = [];

  // Reference & date block
  body.push(
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: noBorders,
      rows: [
        new TableRow({
          children: [
            new TableCell({ borders: noBorders, children: [p(`Ref: ${req.reference}`, { bold: true, after: 0 })] }),
            new TableCell({ borders: noBorders, children: [p(`Date: ${dateStr}`, { after: 0, align: AlignmentType.RIGHT })] }),
          ],
        }),
      ],
    })
  );
  body.push(p(" ", { after: 60 }));

  if (tpl.title) {
    body.push(p(tpl.title, { bold: true, color: c.colors.blue, size: 30, after: 200, align: AlignmentType.CENTER }));
  }

  // Recipient block
  const recipientLines = [req.recipientName, req.recipientCompany, ...(req.recipientAddress ?? "").split(/\r?\n/)].filter((l) => l && l.trim());
  if (recipientLines.length) {
    body.push(p("To:", { bold: true, after: 0, color: c.colors.grey }));
    recipientLines.forEach((l, i) => body.push(p(l!, { after: i === recipientLines.length - 1 ? 200 : 0 })));
  }

  if (req.subject) {
    body.push(p(`Subject: ${req.subject}`, { bold: true, after: 200 }));
  }

  if (req.body) body.push(...paragraphsFromBody(req.body));

  if (tpl.showLineItems && req.lineItems?.length) {
    body.push(p(" ", { after: 60 }));
    body.push(lineItemsTable(req));
    body.push(p(" ", { after: 60 }));
  }

  if (req.terms) {
    body.push(p("Terms & Conditions", { bold: true, after: 60, color: c.colors.navy }));
    body.push(...paragraphsFromBody(req.terms));
  }

  // Signature block
  body.push(p(" ", { after: 200 }));
  body.push(p("Yours faithfully,", { after: 480 }));
  body.push(p(`For ${settings.companyName}`, { bold: true, after: 0 }));
  if (req.signatoryName) body.push(p(req.signatoryName, { after: 0 }));
  if (req.signatoryTitle) body.push(p(req.signatoryTitle, { color: c.colors.grey, after: 0 }));

  const doc = new Document({
    creator: settings.companyName,
    title: `${tpl.title || "Letter"} ${req.reference}`,
    styles: { default: { document: { run: { font: c.fonts.body, size: c.fonts.bodySizePt * 2, color: c.colors.black } } } },
    sections: [
      {
        properties: {
          page: {
            size: { width: mm(c.page.widthMm), height: mm(c.page.heightMm) },
            margin: { top: mm(c.margins.topMm), bottom: mm(c.margins.bottomMm), left: mm(c.margins.leftMm), right: mm(c.margins.rightMm), header: mm(10), footer: mm(10) },
          },
        },
        headers: { default: buildHeader(settings) },
        footers: { default: buildFooter(settings) },
        children: body,
      },
    ],
  });

  return Packer.toBuffer(doc);
}

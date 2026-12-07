/**
 * Letterhead layout configuration.
 *
 * The original letterhead (.docx) is the official stationery design. This
 * config reproduces its *structure* – logo top-left, company name, blue rule,
 * contact strip in the footer – so that generated documents stay consistent
 * with the stationery. Adjust the values below to match the supplied file
 * exactly once it is available (positions, font sizes, footer wording).
 *
 * Logo: place the ORIGINAL logo extracted from the letterhead at
 * /public/brand/logo.png (PNG, ≥ 600 px wide). Do not redesign it.
 */

export const letterheadConfig = {
  page: { widthMm: 210, heightMm: 297 },
  margins: { topMm: 42, bottomMm: 30, leftMm: 22, rightMm: 22 },
  logo: { path: "public/brand/logo-opaque.png", widthPx: 232, heightPx: 80 },
  fonts: { body: "Calibri", heading: "Calibri", bodySizePt: 11 },
  colors: { blue: "1457A6", navy: "10243A", grey: "6B7280", black: "171717" },
  header: {
    showCompanyName: true,
    showTagline: false, // tagline is printed in the footer, as on the supplied stationery
    tagline: "POWER • MEP • CONSTRUCTION",
    ruleThicknessPt: 1.5,
  },
  footer: {
    // Order of items in the footer contact strip. Empty values are skipped.
    items: ["address", "poBox", "phone", "mobile", "email", "website"] as const,
    showRegistration: true, // CR / VAT line
    separator: "   |   ",
  },
  templates: {
    letter: { title: "", showLineItems: false },
    correspondence: { title: "", showLineItems: false },
    quotation: { title: "QUOTATION", showLineItems: true },
    proposal: { title: "COMMERCIAL PROPOSAL", showLineItems: true },
    "purchase-order": { title: "PURCHASE ORDER", showLineItems: true },
  },
};

export type LetterheadTemplate = keyof typeof letterheadConfig.templates;

# AL SHUROOQ AL ZAHI CONTRACTING LLC SPC — Corporate Website

Premium corporate website for an Abu Dhabi electrical, power and MEP contracting company.
Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS · Framer Motion · Lucide · Prisma/PostgreSQL · NextAuth.

## Contents

- [Features](#features)
- [Project structure](#project-structure)
- [Quick start](#quick-start)
- [Branding assets (required before launch)](#branding-assets-required-before-launch)
- [Configuration](#configuration)
- [Database](#database)
- [Admin dashboard](#admin-dashboard)
- [Letterhead document generator](#letterhead-document-generator)
- [SEO](#seo)
- [Deployment](#deployment)
- [Content integrity rules](#content-integrity-rules)

## Features

| Area | Delivered |
|---|---|
| Public pages | Home, About, Services (index + 12 detail pages), Power & Electrical Infrastructure, MEP & Construction, Projects & Gallery (filterable, lightbox), Quality/Safety/HSE, Downloads, Contact |
| Design | Corporate blue `#1457A6` / navy `#10243A` system, Inter + Manrope typography, full-width hero banners, service cards, subtle Framer Motion reveals, responsive navigation with mobile hamburger menu |
| Enquiries | Validated contact form (zod, client + server), honeypot, rate limiting, PostgreSQL storage, SMTP email notification, WhatsApp button |
| Documents | Downloads page for company profile & letterhead; admin generator producing A4 `.docx` letters, quotations, proposals, purchase orders and correspondence on the official letterhead |
| Admin | Secure dashboard (NextAuth credentials, JWT sessions, bcrypt) with role-based access: ADMIN / EDITOR / VIEWER. Manage company settings, services, projects, banners, media, documents, enquiries, users. Audit log. |
| SEO | Per-page titles/descriptions, Open Graph & Twitter cards, canonical URLs, JSON-LD (Organization, Service, Breadcrumb), `sitemap.xml`, `robots.txt`, alt attributes |
| Resilience | Public site renders fully from static content when `DATABASE_URL` is unset; database content overrides static content once seeded |

## Project structure

```
├── prisma/            schema.prisma, seed.ts
├── public/
│   ├── brand/         logo files  ← replace placeholders with the original logo
│   ├── images/        photography (see images/README.md for the full manifest)
│   ├── documents/     company profile PDF + letterhead DOCX
│   └── uploads/       admin uploads (git-ignored)
├── src/
│   ├── app/
│   │   ├── (site)/    public pages
│   │   ├── admin/     dashboard pages
│   │   ├── api/       enquiry, auth, admin CRUD, upload, document generator
│   │   ├── sitemap.ts, robots.ts, layout.tsx, globals.css
│   ├── components/    layout / ui / sections / admin
│   ├── data/          company.ts (identity, nav, values), services.ts, projects.ts
│   ├── lib/           auth, prisma, content (DB→static fallback), mail, seo,
│   │                  validation, documents (docx), letterhead (layout config)
│   └── middleware.ts  protects /admin and /api/admin
├── .env.example
└── tailwind.config.ts
```

## Quick start

```bash
# 1. Install
npm install

# 2. Configure
cp .env.example .env            # edit values (see Configuration)

# 3. Database (PostgreSQL ≥ 13)
npm run db:migrate              # creates tables  (prisma migrate dev --name init)
npm run db:seed                 # admin user + services + sample gallery + settings

# 4. Run
npm run dev                     # http://localhost:3000   admin: /admin/login
```

Without a database: leave `DATABASE_URL` empty. The public site runs from `src/data/*`; the admin dashboard and enquiry storage require PostgreSQL (enquiries will still be emailed if SMTP is configured).

## Branding assets (required before launch)

The letterhead is the source of truth for identity. Add these files — the site shows neutral placeholders until they exist:

1. **Logo** → `public/brand/logo.svg` (or `.png`, update `company.logo` in `src/data/company.ts`), `logo-white.svg`, `logo-mark.svg`, and `logo.png` (used inside generated .docx files). Use the original logo; do not redesign it.
2. **Photography** → `public/images/…` as listed in `public/images/README.md`. Use the company-profile PDF imagery as the visual reference. Keep gallery items marked *illustrative* unless they are verified company projects.
3. **Documents** → `public/documents/Al-Shurooq-Al-Zahi-Company-Profile.pdf` and `Al-Shurooq-Al-Zahi-Letterhead.docx` (or upload via Admin → Documents).
4. **Letterhead layout** → tune margins, fonts, footer order in `src/lib/letterhead.ts` to match the original stationery exactly.
5. `public/favicon.svg` is a placeholder; add `favicon.ico` / `apple-touch-icon.png` if desired and update `src/app/layout.tsx`.

## Configuration

All contact details that were masked on the supplied letterhead are **configurable placeholders**. Empty values are hidden on the site rather than published as fact.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for SEO/sitemap |
| `NEXT_PUBLIC_PHONE`, `NEXT_PUBLIC_MOBILE` | Shown in header/footer/contact when set |
| `NEXT_PUBLIC_WHATSAPP` | Digits only, international format; enables WhatsApp button |
| `NEXT_PUBLIC_CR_NUMBER`, `NEXT_PUBLIC_VAT_NUMBER` | Registration numbers (footer, contact, letterhead) |
| `NEXT_PUBLIC_MAP_EMBED_URL` or `NEXT_PUBLIC_MAP_LAT/LNG` | Google Maps location |
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXTAUTH_URL`, `NEXTAUTH_SECRET` | Auth (generate secret: `openssl rand -base64 32`) |
| `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD` | Initial admin created by seed — change after first login |
| `SMTP_*`, `MAIL_FROM`, `MAIL_TO` | Enquiry notifications |
| `UPLOAD_DIR`, `MAX_UPLOAD_MB` | Admin uploads |

Once the database is seeded, the same values can be edited in **Admin → Company Settings**; database values override environment values.

## Database

Schema: `prisma/schema.prisma` — `User`, `SiteSetting`, `Service`, `Project`, `Banner`, `Document`, `MediaAsset`, `Enquiry`, `GeneratedDocument`, `AuditLog`.

```bash
npm run db:migrate      # development migrations
npm run db:deploy       # production: prisma migrate deploy
npm run db:studio       # browse data
```

## Admin dashboard

`/admin/login` — credentials from the seed (`SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD`).

| Role | Permissions |
|---|---|
| **ADMIN** | Everything, including company settings, users, deletion |
| **EDITOR** | Create/edit services, projects, banners, media, documents; manage enquiries; generate letterhead documents |
| **VIEWER** | Read-only access to dashboard and enquiries |

Security: JWT sessions (8 h), bcrypt (cost 12), middleware guard on `/admin/*` and `/api/admin/*`, server-side role checks on every API route, zod validation, upload type/size whitelist, security headers in `next.config.mjs`, audit log of content changes.

## Letterhead document generator

Admin → **Letterhead Generator**. Choose a template (letter, quotation, commercial proposal, purchase order, correspondence), fill in reference, recipient, subject, body, line items (quotation/proposal/PO) and signatory, then download an A4 `.docx` with the official header (logo + company name + blue rule) and footer (contact strip, CR/TRN, page numbers). Layout values live in `src/lib/letterhead.ts`; contact details come from Company Settings.

Convert to PDF with Word/LibreOffice (`soffice --headless --convert-to pdf file.docx`) if a PDF is required.

## SEO

- Titles, descriptions and keywords per page via `buildMetadata()` in `src/lib/seo.ts` (keyword set targets Abu Dhabi/UAE electrical, substation, EHV/HV cable, MEP and industrial electrical searches).
- Open Graph image: add `public/images/og-default.jpg` (1200×630).
- `GET /sitemap.xml` and `GET /robots.txt` are generated by `src/app/sitemap.ts` / `robots.ts`.
- JSON-LD: Organization (site layout), Service (service pages), BreadcrumbList (inner pages).

## Deployment

**Vercel / Netlify (recommended for Next.js)**
1. Provision PostgreSQL (Neon, Supabase, RDS…) and set all env vars from `.env.example`.
2. Build command `npm run build` (runs `prisma generate`), then `npx prisma migrate deploy && npm run db:seed` once.
3. Uploads: serverless file systems are ephemeral — swap the `fs.writeFile` in `src/app/api/admin/upload/route.ts` for S3/Vercel Blob/Cloudinary, or deploy on a VM/container with persistent storage.

**VM / Docker (persistent uploads)**
```bash
npm ci && npm run build
npx prisma migrate deploy && npm run db:seed
NODE_ENV=production npm start        # behind Nginx/Caddy with HTTPS
```
Point `UPLOAD_DIR` to a persistent volume mounted at `public/uploads`.

**Checks before go-live**
- `npm run typecheck && npm run lint && npm run build`
- Replace placeholder logo, images and documents; verify phone/CR/VAT values.
- Set `NEXTAUTH_SECRET`, change the seeded admin password, restrict `MAX_UPLOAD_MB`.
- Add Google Search Console verification and submit `/sitemap.xml`.

## Content integrity rules

Built into the codebase per the brief:
- Letterhead branding is primary; the MASAI profile was treated as a technical/design reference only. No MASAI identity, address, logo, clients, certifications or project claims are used.
- No invented ISO certifications, statistics, client logos or project claims. Gallery items default to `illustrative: true` and are labelled as industry imagery until verified.
- Masked contact details are never published as verified; blank fields are hidden.

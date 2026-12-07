# Rock Gold Trading — Company Profile Website

Corporate website for **Rock Gold Trading and Equipment Rentals Corporation** (Batangas City, est. 2009).
It turns the 13-page printed company profile into an interactive site and serves the **original,
unmodified PDF** in a dedicated viewer with download.

| Route              | What it is                                                                 |
| ------------------ | -------------------------------------------------------------------------- |
| `/`                | Full company profile as website sections (hero + 12 sections from the PDF) |
| `/company-profile` | In-page viewer for the original 13-page PDF (React-PDF / PDF.js)           |
| `/contact`         | Contact details, directions, and an inquiry form that composes an email    |

All routes are statically prerendered. There is no backend, database, auth or CMS.

## Tech stack

- **Next.js 16** (App Router, Turbopack, Cache Components) · **React 19** · **TypeScript**
- **Tailwind CSS 4** (design tokens in `src/app/globals.css`)
- **react-pdf 11** + **pdfjs-dist 6.5.438** (pinned to the exact version react-pdf ships with)
- **motion** (Motion for React) for scroll reveals and the roadmap progress rail
- **lucide-react** icons · Google Fonts via `next/font` (Barlow Condensed, Inter, Space Mono)
- ESLint (`eslint-config-next`) · Prettier (+ Tailwind class sorting)

shadcn/ui was deliberately not added: the UI needs only a handful of simple primitives
(`src/components/ui`), so it would add dependencies without a clear benefit.

## Getting started

Requires Node.js 20.9+.

```bash
npm install
npm run dev          # http://localhost:3000
```

| Script               | Purpose                                                  |
| -------------------- | -------------------------------------------------------- |
| `npm run build`      | Production build                                         |
| `npm start`          | Serve the production build                               |
| `npm run lint`       | ESLint                                                   |
| `npm run typecheck`  | Generate route types and run `tsc --noEmit`              |
| `npm run format`     | Prettier (write) — `format:check` to verify only         |
| `npm run verify:pdf` | Confirm the served PDF is byte-identical to the original |

## Project structure

```
public/
  documents/rock-gold-trading-company-profile.pdf   ← the original PDF, unmodified
  logos/company-logo*.png, mark*.png                ← official logo (cut from the PDF cover)
  logos/client-logos/*.png                          ← the 24 client logos from PDF page 7
  images/company/profile-page-*.jpg                 ← page previews used in the hero
src/
  app/                    ← routes, layout, metadata, icons, sitemap, robots, 404
  components/layout/      ← Navbar (sticky, active section, mobile menu), Footer
  components/sections/    ← one component per profile section
  components/pdf/         ← PDFViewer, PDFToolbar, PDFPage, loader + fallback
  components/ui/          ← Reveal, SectionHeader, ButtonLink, Logo, CatalogueGrid
  components/contact/     ← InquiryForm
  data/                   ← ALL website copy (company, timeline, clients, services, …)
  lib/                    ← small helpers, site URL
  types/                  ← shared TypeScript types
scripts/verify-pdf.mjs    ← SHA-256 integrity check for the PDF
```

## Editing content

All text lives in `src/data/*.ts`, separate from the components. Copy was taken verbatim from the PDF.

- Company facts, mission/vision, promise, PDF info → `company.ts`
- Roadmap → `timeline.ts` · Core values → `core-values.ts`
- Clients → `clients.ts` (add logos to `public/logos/client-logos/`)
- Services and "Why choose us" → `services.ts`
- Heavy / light equipment → `equipment.ts` · Materials and supply commitments → `materials.ts`
- Phone, email, address, map link → `contact.ts`

### Adding equipment or material photos

The original PDF contains no photographs, so the equipment and materials grids are typographic
(matching the printed profile). To add approved photos, place them in
`public/images/equipment/` or `public/images/materials/` and set the optional `image` field
on the item, e.g. `{ name: "Backhoe", slug: "backhoe", image: "/images/equipment/backhoe.jpg" }`.
The card renders the photo automatically via `next/image`.

### Replacing the company profile PDF

Overwrite `public/documents/rock-gold-trading-company-profile.pdf` with the new file (same name),
update `pages` / `sizeLabel` in `src/data/company.ts`, and update `EXPECTED_SHA256` in
`scripts/verify-pdf.mjs`. Never re-export or compress the file — it is served exactly as uploaded.

## PDF viewer notes

- The PDF.js worker is configured inside `PDFViewer.tsx` (same module that renders `<Document>`) from
  `pdfjs-dist/build/pdf.worker.min.mjs`. Keep `pdfjs-dist` pinned to the version react-pdf depends on
  (`npm ls pdfjs-dist` should show a single deduped version).
- The viewer is client-only (`next/dynamic` with `ssr: false`) and loaded in its own chunk.
- Only pages within ~1.5 screens of the viewport hold a canvas; others are sized placeholders, so
  memory stays low and nothing shifts. Device pixel ratio is capped at 2×.
- Each page has its own Suspense boundary so a page that is still preparing never hides the viewer.
- Controls: previous/next, jump to page, zoom 50–300%, fit to width, full screen (where the browser
  supports it), keyboard (← → to change page, + / − / 0 to zoom), open in new tab, download.
- If the document can't load, a fallback offers "Open PDF" and "Download PDF" links.

## Deployment (Vercel)

1. Push the project to a GitHub repository.
2. In Vercel → **Add New… → Project**, import the repository. The framework preset is detected as
   Next.js; keep the default build command (`next build`) and output settings.
3. Add the environment variable below (Production) once the domain is known, then deploy.

| Variable               | Required | Example                       | Purpose                                                                  |
| ---------------------- | -------- | ----------------------------- | ------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL` | Optional | `https://rockgoldtrading.com` | Absolute URLs for Open Graph, sitemap and robots; enables canonical tags |

Without it, Vercel's production URL is used for absolute links and no canonical tag is emitted.

### Custom domain

1. Vercel project → **Settings → Domains** → add `rockgoldtrading.com` and `www.rockgoldtrading.com`
   (choose one as primary; Vercel redirects the other).
2. At the domain registrar, create the DNS records Vercel shows (typically an `A` record for the apex
   and a `CNAME` for `www` pointing to Vercel).
3. Set `NEXT_PUBLIC_SITE_URL` to the primary domain and redeploy.

> `rockgoldtrading.com` is listed in the PDF as the company's existing website. Check with whoever
> manages that domain and any site currently on it before pointing DNS to Vercel.

### Pre-deploy checklist

```bash
npm run lint && npm run typecheck && npm run build && npm run verify:pdf
```

## Future extensions (not implemented)

The structure leaves room for a CMS, equipment inventory, quotation requests, or a contact form
backed by an email service (swap `InquiryForm`'s `onSubmit` for a Route Handler). Add these only
when a business requirement calls for them.

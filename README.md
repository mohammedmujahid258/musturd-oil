# Sona Sarson — Heritage Wood-Pressed Mustard Oil

A complete Next.js 15 App Router website for **Sona Sarson**, an artisanal single-origin Lakdi Kolhu (wood-pressed Kachi Ghani) mustard oil millhouse.

## Project Structure

- `app/` — Next.js App Router pages (`/`, `/products`, `/our-process`, `/recipes`, `/contact`) and API route handlers (`/api/batch`, `/api/inquiry`)
- `components/` — Interactive React client & server components (`Header`, `Footer`, `ProductShowcase`, `CartDrawerDialog`, `BatchTracer`, `RecipesSection`, `FaqAccordion`, `InquiryForm`, `Artworks`)
- `lib/data.ts` — Product catalog, NABL batch purity certificates, process steps, recipes, and FAQs
- `public/images/` — Static image assets

## Running Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Verification Commands

```bash
npm run typecheck
npm run lint
npm run build
```

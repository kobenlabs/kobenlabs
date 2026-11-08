# Koben Labs Website

A responsive Next.js App Router marketing site for Koben Labs. The design uses a layered blue brand system, abstract CSS/SVG artwork, and motion that respects reduced-motion preferences.

## Run locally

- Install dependencies with `pnpm install`.
- Start the development server with `pnpm dev`.
- Check types with `pnpm typecheck` and create a production build with `pnpm build`.

## Replace placeholders

- Home-page copy and product concepts: `content/home.ts`.
- Editorial drafts: `content/insights.ts`.
- Partner names and testimonials are explicitly labeled placeholders in `content/home.ts`.
- Team and legal copy are placeholders in `components/pages/marketing-pages.tsx`; replace them with approved names, photos, and legal language before launch.
- The contact endpoint validates submissions but does not deliver email yet. Configure an email provider in `app/api/contact/route.ts` before production use. The current in-memory rate-limit is only a starter stub.
- Replace `kobenlab.example` with the approved canonical domain in `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts`, and the organization JSON-LD in `app/page.tsx`.

## Motion and whimsy

- Toggle the small party interaction and ambient-motion affordances in `lib/flags.ts`.
- The site also honors `prefers-reduced-motion` for CSS and JavaScript motion.

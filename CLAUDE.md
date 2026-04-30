# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Marketing site for **FixRight**, a handyman service in Nashville, TN (production domain: `fixrightnashville.com`). Single-page Next.js App Router site composed of section components stacked under `app/page.tsx`, plus one API route that emails inbound quote requests via Resend.

## Commands

```bash
npm run dev      # Next.js dev server on http://localhost:3000
npm run build    # Production build
npm run start    # Run the production build
npm run lint     # ESLint (eslint-config-next, core-web-vitals + typescript)
```

No test runner is configured.

## Stack

- Next.js 16 (App Router, RSC enabled) + React 19 + TypeScript (strict)
- Tailwind CSS v4 via `@tailwindcss/postcss`; theme tokens live in `app/globals.css`
- shadcn/ui — style `new-york`, base color `neutral`, icon library `lucide`. New components should be added with the shadcn CLI and will land in `components/ui/`.
- `framer-motion` for reveal/scroll animations (see `components/ui/Animation.tsx`, `RevealOnScroll.tsx`)
- `embla-carousel-react` (+ autoplay) for `Testimonials` and `our-works` carousels
- `sonner` for toast notifications — the `<Toaster />` is mounted globally in `app/layout.tsx`
- Path alias `@/*` resolves to the repo root (e.g. `@/components/ui/button`, `@/lib/utils`)

## Architecture

**Single-page composition.** `app/page.tsx` imports each section component and renders them in order inside `<main>` (Header, Hero, AboutUs, OurServices, OurWorks, HowItWorks, Testimonials, FAQ, Contact, Footer). To add a section, create the component in `components/` and slot it into `page.tsx`. Section components own their own copy/data — there is no CMS or content layer.

**SEO surface lives in three places:**
- `app/layout.tsx` — `metadata` export (title, description, keywords, OpenGraph, canonical, Google site verification meta tag)
- `app/sitemap.ts` — sitemap entries (Next.js Metadata Routes convention)
- `app/robots/route.ts` — robots.txt is served from a custom Route Handler (note: this is **not** the standard `app/robots.ts` Metadata Route). If editing robots rules, edit this file.

**Contact form flow.** `components/ui/MailForm.tsx` (client component) POSTs JSON `{ name, email, phone, message }` to `app/api/contact/route.ts`. The route uses `Resend` (`RESEND_API_KEY` env var) to send to `fixrightnashville@gmail.com` with `from: "Website <noreply@resend.dev>"`. Success/failure is surfaced to the user via `sonner` toasts. `MailForm` is rendered inside `components/contact.tsx`.

**Environment.** `RESEND_API_KEY` must be set in `.env.local` for the contact route to work in dev.

**Conventions worth preserving:**
- `lib/utils.ts` exposes `cn()` (clsx + tailwind-merge) — use it for conditional class composition rather than template-string concatenation; shadcn components depend on it.
- File naming in `components/` is mixed (PascalCase for some, kebab-case for others). Match the existing siblings rather than imposing one style.
- `components/ui/` holds both shadcn primitives (button, dialog, accordion, carousel, sonner) and bespoke presentational components (e.g. `OurWorksCard`, `ServiceCard`, `MailForm`). Treat it as the leaf-component layer; section-level components live one directory up in `components/`.

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Marketing site for **FixRight**, a handyman service in Nashville, TN (production domain: `fixrightnashville.com`). One long landing page (`/`) composed of section components, a `/thank-you` confirmation page, and one API route that emails inbound quote requests via Resend.

## Commands

```bash
npm run dev      # Next.js dev server (Turbopack) on http://localhost:3000
npm run build    # Production build
npm run start    # Run the production build
npm run lint     # ESLint (eslint-config-next, core-web-vitals + typescript)
```

No test runner is configured. Use npm — the repo tracks `package-lock.json` only.

## Stack

- Next.js 16 (App Router, RSC enabled) + React 19 + TypeScript (strict)
- Tailwind CSS v4 via `@tailwindcss/postcss`; theme tokens live in `app/globals.css`
- shadcn/ui — style `new-york`, base color `neutral`, icon library `lucide`. Add new primitives with the shadcn CLI; they land in `components/ui/`.
- `framer-motion` for reveal/scroll animations (`components/ui/Animation.tsx` = on-mount appear, `RevealOnScroll.tsx` = on-scroll, `once: true`)
- `embla-carousel-react` (+ autoplay) for `Testimonials`, `our-works`, and the per-project image carousel in `OurWorksCard`
- `sonner` for toast notifications — `<Toaster />` is mounted globally in `app/layout.tsx`
- Path alias `@/*` resolves to the repo root (e.g. `@/components/ui/button`, `@/lib/utils`)

## Architecture

**Single-page composition.** `app/page.tsx` renders `<Header />`, then the sections inside `<main>` (Hero, AboutUs, OurServices, OurWorks, HowItWorks, Testimonials, FAQ, Contact), then `<Footer />`. Section components own their own copy, images, and data inline — there is no CMS or content layer, and content arrays (portfolio images, testimonials, FAQ entries) are hardcoded in JSX.

**Page shell.** Both `app/page.tsx` and `app/thank-you/page.tsx` repeat the same wrapper: `<div className="bg-[#f6f1eb] font-sans">` + Header + main + Footer. Brand colors are literal Tailwind arbitrary values, not theme tokens — `#f6f1eb` (page background) and `#ae7b46` (brand brown, used for the scrolled header and CTA sections).

**In-page navigation is JS scrolling, not anchors.** `components/header.tsx` holds `NAV_ITEMS = ["Services", "Portfolio", "Reviews", "FAQ", "Contact"]` and calls `getElementById(item.toLowerCase()).scrollIntoView()`. Each section sets a matching lowercase `id` on its `<section>`. Adding or renaming a nav item means keeping the label and the section `id` in sync. `components/ui/ScrollButton.tsx` does the same for in-page CTAs and can fire a GTM event on click.

**Analytics.** `lib/gtm.ts` exports `GTM_ID` (`NEXT_PUBLIC_GTM_ID`, falling back to a hardcoded container ID) and `gtmEvent(event, params)`, which pushes to `window.dataLayer`. `app/layout.tsx` injects the GTM script and `<noscript>` iframe, both gated on `GTM_ID`. Track new conversions by calling `gtmEvent` from a client component rather than adding another script tag. The `generate_lead` event fires in `MailForm` only when the API responds `{ lead: true }`.

**Contact form flow.** `components/ui/MailForm.tsx` (client, rendered inside `components/contact.tsx`) POSTs `{ name, email, phone, message, website }` to `app/api/contact/route.ts`. `website` is a hidden honeypot: if it's non-empty the route returns `{ success: true, lead: false }` without sending mail or counting as a conversion. The route also applies an in-memory per-IP rate limit (3 requests / 60s, keyed on `x-forwarded-for`), required-field and length validation mirroring the input `maxLength` attributes, and HTML-escapes values into the email body. On success the client redirects to `/thank-you`; sonner toasts are used only for errors.

**Environment.** `RESEND_API_KEY` must be set in `.env.local` for the contact route to work in dev. `NEXT_PUBLIC_GTM_ID` is optional.

**SEO surface lives in four places** — all absolute URLs are hardcoded, so a domain change touches every one:
- `app/layout.tsx` — root `metadata` (title, description, keywords, OpenGraph, canonical, Google site verification meta tag)
- `app/thank-you/page.tsx` — its own `metadata` export
- `app/sitemap.ts` — sitemap entries (Next.js Metadata Route)
- `app/robots/route.ts` — robots.txt served from a custom Route Handler, **not** the standard `app/robots.ts` Metadata Route. Edit this file for robots rules.

Note the existing inconsistency: canonical/OG URLs use `www.fixrightnashville.com` while sitemap/robots use the bare domain.

## Conventions worth preserving

- `lib/utils.ts` exposes `cn()` (clsx + tailwind-merge) — use it for conditional class composition rather than template-string concatenation; shadcn components depend on it.
- File naming in `components/` is mixed (PascalCase for some, kebab-case for others). Match the existing siblings rather than imposing one style.
- `components/ui/` holds both shadcn primitives (button, dialog, accordion, carousel, sonner) and bespoke presentational components (`OurWorksCard`, `ServiceCard`, `MailForm`, `Step`, `ScrollButton`). Treat it as the leaf-component layer; section-level components live one directory up in `components/`.
- Sections are server components by default; add `"use client"` only to the leaf that actually needs state, effects, or framer-motion.

# Payriff website

Payriff's marketing website: 19 pages built from the Figma design, plus new Log in and Sign up screens.

**Stack:** Next.js 16 (App Router), React 19, Tailwind CSS 4, TypeScript. There is no animation library: all motion is CSS, SVG, Canvas and small React components.

## Getting started

You need Node.js `>=20.9.0` and pnpm. No environment variables (`.env`) are required.

```bash
pnpm install
pnpm dev
```

The site runs at http://localhost:3000.

| Command | What it does |
|---|---|
| `pnpm dev` | Starts the development server |
| `pnpm build` | Creates a production build |
| `pnpm start` | Serves the production build |
| `pnpm lint` | Runs ESLint |
| `pnpm exec tsc --noEmit` | Checks types |

## Pages

| Section | Routes |
|---|---|
| Main | `/`, `/about`, `/pricing`, `/resources`, `/contact`, `/privacy` |
| Account | `/login`, `/signup` |
| Products | `/oneclick`, `/citycard`, `/mobile-app` |
| Solutions | `/solutions/` + `dashboard`, `invoices`, `create-an-invoice`, `bulk-invoice`, `payout`, `transactions`, `qr-payments`, `wallet`, `delivery-paylink`, `terminal-payments` |

## Project structure

```
src/
  app/                  pages, layout, globals.css (colours, shared animations)
  components/
    site/               header, footer, FAQ, app banner
    ui/                 shared parts: scroll reveal, waves, headings
    home/, about/ ...   sections of each page
    auth/               Log in and Sign up forms
    products/           Oneclick, CityCard, Mobile app
    solutions/shared/   template shared by all Solutions pages
  lib/site.ts           menu, footer, external links and the general FAQ
public/                 images and SVGs, grouped by page
docs/animations.md      every animation: where, how and how long
```

## Good to know

- **Menu, footer and external links** are all set in `src/lib/site.ts`.
- **Don't put `display: contents` on a page's top element.** Next.js can't measure its position, so the page won't open at the top after navigation.
- **Keep `data-scroll-behavior="smooth"` on `<html>`.** Without it, smooth scrolling interferes with page changes in the same way.
- **This Next.js version is recent.** Check the docs in `node_modules/next/dist/docs/` before writing code.

## Still to do

- [ ] Contact form backend: for now the form opens an email to `info@payriff.com` in the visitor's mail app
- [ ] Log in and Sign up backend: the forms check their fields but send nothing, and link to the current dashboard instead
- [ ] App Store link: the current one returns 404
- [ ] Contact page: exact office address, and links to the sales and support chats
- [ ] Target of the "Learn more" button on Solutions pages (currently the API docs)
- [ ] Azerbaijani and Russian versions: the site is English only
- [ ] Testing in Safari, Firefox and on real phones

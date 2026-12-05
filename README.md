# Huurbaken

Website for Huurbaken, a fictional Dutch company that buys rented homes and buildings directly from their owners. The main goal of the site is getting property owners to leave their details.

- **Stack:** Next.js 16 (App Router, static export), TypeScript, Tailwind CSS 4
- **Languages:** Dutch (`/nl/`) and English (`/en/`), with a language switch that keeps you on the same page
- **Brand:** colours, fonts and logo follow the Huurbaken brand identity kit (kept outside this repo). The values the site uses are in `app/globals.css` (colours, radii) and `app/fonts.ts` (fonts)

## Pages

| | Dutch | English |
|---|---|---|
| Home | `/nl/` | `/en/` |
| How it works | `/nl/hoe-het-werkt/` | `/en/how-it-works/` |
| What we buy | `/nl/wat-we-kopen/` | `/en/what-we-buy/` |
| About us | `/nl/over-ons/` | `/en/about/` |
| Get an offer | `/nl/bod-aanvragen/` | `/en/get-an-offer/` |

`/` redirects to `/nl/`. Unknown URLs show a bilingual 404 page.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000/nl/
npm run build    # static site in /out
npm start        # serve /out locally
```

## Deploy

The build output (`/out`) is plain static files, so it runs on any static host.

**Cloudflare Pages:** connect the repo, framework preset *Next.js (Static HTML Export)*, build command `npm run build`, output directory `out`. `public/_redirects` and `public/_headers` handle the `/` redirect and long-term caching.

**Vercel:** import the repo, no settings needed. `vercel.json` handles the `/` redirect.

## Lead form (test version)

The offer form validates input and shows every state (errors, sending, success, network error), but it doesn't send data anywhere yet.

- With no configuration, submitted leads are saved in the browser's `localStorage` under `huurbaken-test-leads`.
- Enter the name `test error` to see the network-error state.
- To send leads to a real backend, set `NEXT_PUBLIC_LEAD_ENDPOINT` to a URL that accepts a JSON `POST`, then rebuild. See `lib/lead.ts`.

## Where things are

```
app/            routes, layouts, global styles
app/fonts/      the two web fonts and their licences (SIL Open Font License)
components/     header, footer, form, illustrations, page sections
content/        all copy: nl.ts and en.ts (same structure)
lib/            routing and slugs (i18n.ts), form submission (lead.ts)
public/         favicons, manifest, host config
```

To change text, edit `content/nl.ts` and `content/en.ts`. TypeScript flags any key that's missing in one of the two languages.

## Performance

- Every page is pre-rendered HTML. CSS is inlined, so there's no render-blocking stylesheet.
- The illustrations are inline SVG generated at build time: no image downloads.
- Two self-hosted font files (53 KB together), preloaded with `font-display: swap`. Archivo is cut down to capitals, digits and punctuation (all Archivo text is uppercase), and its fallback fonts are scaled to the same width, so headlines don't shift when it loads.
- The only client-side JavaScript component is the offer form. The menu and FAQ use native `<details>` elements.

Lighthouse on the home page (local build): 100 performance on desktop and mobile, with LCP 0.3 s on desktop and 1.1 s on mobile and CLS 0.

---

Huurbaken is a fictional company. All names, numbers and quotes on the site are sample content.

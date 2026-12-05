# Huurbaken fonts

| Role | Font | Settings |
|---|---|---|
| Headlines | Archivo | width 75%, weight 800, uppercase |
| Small labels | Archivo | width 100%, weight 700, uppercase, letter-spacing 0.08em |
| Body text, buttons, forms | Instrument Sans | weight 400, 500 or 600 |

Both fonts are free under the SIL Open Font License. The licence texts are in `license/`. Source: Google Fonts.

## Files

| File | Size | What's in it |
|---|---|---|
| `archivo-variable-latin.woff2` | 36 KB | Weight 600–800, width 75–100%. Full Latin, for any web use |
| `archivo-caps.woff2` | 25 KB | Weight 700–800, width 75–100%. Capitals, digits and punctuation only. **Used by the website** (all Archivo text there is uppercase) |
| `instrument-sans-variable-latin.woff2` | 28 KB | Weight 400–600 |
| `license/Archivo-License.txt` | | Licence for Archivo |
| `license/InstrumentSans-License.txt` | | Licence for Instrument Sans |

How they were optimised, starting from the Google Fonts originals (Archivo 659 KB, Instrument Sans 194 KB):

- Kept only the weight and width ranges the brand uses.
- Kept only Latin characters: English and Dutch letters and accents (é, ë, ï, ĳ), € and common punctuation.
- Removed hinting and converted to WOFF2.

One variable file per font covers every weight we use, so the site loads two font files in total.

The website also defines fallback fonts (Arial Narrow, Arial, Roboto, DejaVu) scaled with `size-adjust` to Archivo's condensed width. Headlines then wrap the same way before and after Archivo loads, so nothing shifts on screen. See `app/fonts.ts` and `app/globals.css` in the site.

## Using them in Next.js

Copy `archivo-caps.woff2` and `instrument-sans-variable-latin.woff2` into `app/fonts/` and load them with `next/font/local`:

```ts
import localFont from "next/font/local";

export const archivo = localFont({
  src: "./fonts/archivo-caps.woff2",
  weight: "700 800",
  variable: "--font-display",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
});

export const instrumentSans = localFont({
  src: "./fonts/instrument-sans-variable-latin.woff2",
  weight: "400 600",
  variable: "--font-body",
  display: "swap",
});
```

```css
.headline { font-family: var(--font-display); font-stretch: 75%; font-weight: 800; text-transform: uppercase; }
.label    { font-family: var(--font-display); font-stretch: 100%; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
```

## In the logo

The name in every logo file is Archivo, weight 800, width 75%, converted to shapes. The logo files work without the font installed.

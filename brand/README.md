# Huurbaken: brand identity v1

> Huurbaken is a fictional Dutch company that buys tenanted homes and buildings directly from their owners.
> The full visual guide is in `brand-guide.html` (open in a browser) and `brand-guide.pdf`.

## The idea

**Huur** means rent. **Baken** means beacon: a fixed marker on the Dutch coast that ships use to find their way.

**The logo** is a Dutch step gable split in two, forming an H. An orange bar joins the two halves. It's drawn on a 48 × 48 grid with straight edges only.

**Tagline:** NL *Verhuurd verkopen, zonder omwegen.* · EN *Sell it rented. No detours.*

## Logo files (`/logo`)

| File | Use |
|---|---|
| `huurbaken-logo-on-dark.svg` / `-on-light.svg` | **Logo**: the symbol on its own, for small or square spaces (from 16px) |
| `huurbaken-full-logo-on-dark.svg` / `.png` | **Full logo** (logo + name), horizontal, on Nacht or dark photos. The primary version. |
| `huurbaken-full-logo-on-light.svg` / `.png` | Full logo, horizontal, on Kalk, white or Zand |
| `huurbaken-full-logo-stacked-on-dark.svg` / `-on-light.svg` | Full logo, stacked, for square-ish spaces or signage |
| `huurbaken-full-logo-mono-white.svg` / `-mono-black.svg` | One-colour full logo for imagery, signal-orange grounds, print |
| `huurbaken-wordmark-on-dark.svg` / `-on-light.svg` | The name on its own, when the logo already appears nearby |

- **Clear space:** the height of the beacon bar, on every side.
- **Minimum size:** full logo 96px wide on screen (25mm in print). Smaller than that, use the logo on its own.
- **Don't:** recolour the bar anything but Bakenlicht or the mono tone, stretch, outline, add shadows, or rebuild the wordmark in live text.

## Favicon & app icons (`/favicon`)

`favicon.svg` (modern browsers), `favicon.ico` (16/32/48), `apple-touch-icon.png` (180), `icon-192.png`, `icon-512.png`, `icon-maskable.svg` / `icon-maskable-512.png` (Android safe zone).

## Colour (`/colors/tokens.css`, `/colors/tokens.json`)

| Name | Hex | Role |
|---|---|---|
| **Nacht** (night) | `#0A1520` | Primary dark background; text on light |
| **Getij** (tide) | `#12243A` | Cards and panels on dark |
| **Kade** (quay) | `#1E3550` | Lines and borders on dark |
| **Bakenlicht** (beacon light) | `#FF8A3D` | The single signal colour: primary CTA, the bar in the logo |
| Bakenlicht hover | `#FFA061` | CTA hover |
| Bakenlicht pressed | `#E9732A` | CTA active |
| **Kalk** (lime-wash) | `#F5F1E8` | Paper / light sections; text on dark |
| **Zand** (sand) | `#E9E2D3` | Borders and soft fills on Kalk |
| **Wit** (white) | `#FFFFFF` | Cards and panels on Kalk |
| **Baksteen** (brick) | `#A8431A` | Accent text and links on light |
| **Mist** | `#A9B8C6` | Secondary text on dark |
| **Steen** (stone) | `#5B6B7A` | Secondary text on light |
| Groen | `#3CC48B` | Success |
| Rood / Rood licht | `#FF6B6B` / `#B3261E` | Error on dark / on light |

Contrast: Kalk on Nacht 16.3:1 · Nacht on Bakenlicht 7.9:1 · Mist on Nacht 9.1:1 · Steen on Kalk 4.9:1. All pairs used for text pass WCAG AA.

**Rule:** orange is the signal colour. Use it for the main button, the bar in the logo, the answer in a headline ("We don't.") and small markers: the square, checkmarks, step numbers, icons. Never for large areas, body text or hover effects.

## Fonts (`/fonts`)

The font files are in `fonts/`, optimised for the web. The website uses `archivo-caps.woff2` (capitals only, 25 KB) and `instrument-sans-variable-latin.woff2` (28 KB). Licences are in `fonts/license/`. Details in `fonts/FONTS.md`.

- **Display:** Archivo, width 75%, weight 800, uppercase.
- **Labels:** Archivo, width 100%, weight 700, uppercase, +0.08em tracking.
- **Body / UI:** Instrument Sans 400 / 500 / 600.

Type scale: Display XL `clamp(48px, 8vw, 112px)` · Display L `clamp(34px, 5vw, 64px)` · Display M `24–28px` · Body `17px / 1.6` · Small `14px` · Label `12px`.

## Shape & space

- Spacing on a 4px base: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Radius: 6 (chips), 12 (inputs), 20 (cards), pill (buttons).
- Buttons are pills; inputs are 50px tall with 16px text; focus ring is Bakenlicht at 20% opacity, 4px.

## Voice

- Use numbers: how many days, how much, how many steps.
- Stay calm: no hype, no exclamation marks.
- Keep it short: short sentences and everyday words, in Dutch and English.

- ✅ *Your tenants stay. You get a written offer within 48 hours.*
- ❌ *Unlock the hidden value of your real-estate portfolio with our seamless solutions!*

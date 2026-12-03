# Noor Vision GmbH - Team Event Websites

Live: https://noor-vision.github.io/teamevent-malta-2026/

- `/` - the hub: every team event with its dates. The next event that has not ended is marked **Current event**.
- `/<event>/` - one page per event, English (`index.html`) and German (`index-de.html`).

Everything is generated from data. **Do not edit the HTML files or `styles/_tokens.scss` by hand**; they are overwritten by the build.

## Where things live

```
content/<event>.en.json   Text, times, places, pictures of one event (one file per language)
content/<event>.de.json
design-tokens/tokens.json Colours, type, spacing, corners, shadows, motion (W3C design token format 2025.10)
scripts/build.mjs         Builds tokens -> Sass/CSS variables, and content -> all pages + hub
styles/styles.scss        Layout + brand on top of Basecoat (use the tokens: $color-primary, $space-md, $border-radius...)
script.js                 GSAP animations, mobile menu, print button, search
<event>/images/           Pictures for that event (Malta's are in assets/images/)
docs/design-libraries.md  Why GSAP, Phosphor icons, View Transitions, and the token format
```

## Add a new event

1. Copy `content/duesseldorf.en.json` and `content/duesseldorf.de.json` to `content/<new-slug>.en.json` / `.de.json`.
2. Fill in the content. The `event` block (`start`, `end` as YYYY-MM-DD, `dates`, `summary`) drives the hub card.
   - `title` or `text` of a program item can be a list: it is shown as bullet points.
   - Icons are Phosphor names (phosphoricons.com), e.g. `calendar-blank`, `map-pin`, `suitcase-rolling`.
   - Picture paths are from the site root, e.g. `<new-slug>/images/hero.jpg`.
3. Put the pictures (JPG/PNG, any size) in `<new-slug>/images/` and run `npm run images` (needs ffmpeg). Each becomes `<name>.webp` (1600 px) plus `<name>-800.webp` for phones, and the original is removed. In the content files, point to `<new-slug>/images/<name>.webp`.
   - A day picture can get `"focus": "50% 20%"` (CSS object-position) when the crop cuts off what matters.
   - Pictures under CC BY / BY-SA need a line in `credits` (shown in the footer).
   - Optional `hotel` block: generates `<new-slug>/hotel.html` + `hotel-de.html` (see `content/duesseldorf.en.json`). Only facts the hotel publishes; link the source.
4. Run `npm install` (once), then `npm run build`.
5. Check with `npm run serve` -> http://localhost:8000, then commit and push. GitHub Pages updates within a few minutes.

The hub labels (current / upcoming / past) are decided when the build runs. After an event ends, run the build once more and push.

## Change the design

- Colours, spacing, corners, shadows, motion: edit `design-tokens/tokens.json`, then `npm run build`.
- Layout of a component: edit `styles/styles.scss`, then `npm run build`.
- UI components (card, badge, button, alert, table) come from **Basecoat 1.3.0** (shadcn/ui for plain HTML, loaded from jsdelivr). Variants are attributes: `<a class="btn" data-variant="outline" data-size="sm">`. Its theme variables (`--primary`, `--radius`, `--font-sans`) are set from our tokens at the top of `styles.scss`.
- Type: Montserrat only (Google Fonts, 400-800).
- Page structure (sections, markup): edit the templates in `scripts/build.mjs`; every event page changes with it.

## Standards

Semantic HTML with landmarks and a skip link, keyboard focus styles, `prefers-reduced-motion` respected (GSAP and View Transitions), print stylesheet, no build-time dependency except Sass.

# Animation libraries and design tokens: what we use and why

Researched December 2026 for the Noor Vision team event sites. Sources at the bottom.

## Decision

| Need | Choice | Why |
| --- | --- | --- |
| Page-load and scroll reveals, staggered cards, mobile menu | **GSAP 3.15.1** + ScrollTrigger | Already in `script.js`. Since Webflow bought it, GSAP and *all* its former paid plugins (SplitText, MorphSVG, ScrollSmoother...) are free, also for commercial use. GSAP 4 is still beta: stay on 3.x. |
| Simple hover, focus, colour changes | **Plain CSS transitions** with the motion tokens | No JavaScript needed; respects `prefers-reduced-motion` in one place. |
| Moving between the hub and an event page | **CSS View Transitions** (`@view-transition { navigation: auto; }`) | Native cross-page fade, no library. Browsers that don't support it just load the page normally. |
| UI components | **Basecoat 1.3.0** (CSS from jsdelivr) | shadcn/ui's look and component set as plain CSS classes for static HTML: card, badge, button, alert, table. No React, no build step. Themed with our tokens through its CSS variables. |
| Icons | **Phosphor Icons 2.1.2** (web font, regular weight) | One consistent outline family, 1,500+ icons, one CSS file. Class names: `ph ph-<name>` (phosphoricons.com). |

## The libraries compared

- **GSAP**: the most complete timeline and scroll engine. License note: the free "Standard No Charge" license forbids using it inside a tool that competes with Webflow (a visual animation builder). That does not apply to these websites.
- **Motion** (formerly Framer Motion, also vanilla JS): modern and small; its sweet spot is React. Would only make sense if these sites move to React. Roughly 45 kB gzipped for the full package (sources disagree).
- **Anime.js v4**: rewritten in 2025, modular. Good for SVG and number animations; roughly 36-42 kB gzipped for everything, much less for single modules. No advantage over GSAP for what these pages do.
- **Animate.css**: a class library of ready-made keyframes (`animate__fadeInUp`). Fine for a one-off, but it is unmaintained since about 2020 and cannot do scroll timing or staggering. Not recommended.
- **CSS scroll-driven animations** (`animation-timeline: view()`): native scroll reveals with no JavaScript. Baseline since Firefox 159 (autumn 2026), also Chrome/Edge 115+ and Safari 26. A good replacement for the GSAP *reveal* animations in a later step; GSAP would then only run the menu and the hero sequence.

## Design tokens

- Source: `design-tokens/tokens.json`, in the **Design Tokens Format Module 2025.10**, the first stable version of the W3C community-group format (published 28 October 2025). Tools such as Style Dictionary, Tokens Studio (Figma) and Terrazzo read it, so the same file can feed Figma later.
- `npm run build` turns it into:
  - `styles/_tokens.scss`: Sass variables used by `styles.scss` (`$color-primary`, `$space-md`, `$border-radius`...).
  - `styles/_custom-properties.scss`: the same values as CSS variables on `:root` (`--color-primary`...), for inline styles, JavaScript and future themes.
- Token groups: `nv` (brand palette), `color` (roles: bg, surface, text, primary, accent, border, shadow), `font`, `space`, `border-radius(-lg)`, `shadow`, `transition`, `ease`, `duration`.
- Rule: components use `color.*` role tokens, not the raw `nv.*` palette, so a later colour change happens in one place.
- We generate with a small dependency-free script (`scripts/build.mjs`). Switch to Style Dictionary only if we need many outputs (iOS, Android, Figma variables).

## Sources

- [Basecoat](https://basecoatui.com/) · [basecoat-css on npm](https://www.npmjs.com/package/basecoat-css)
- [Webflow makes GSAP 100% free](https://webflow.com/blog/gsap-becomes-free) · [GSAP pricing](https://www.gsap.com/pricing/) · [GSAP standard license](https://gsap.com/community/standard-license/)
- [Motion feature comparison](https://motion.dev/docs/feature-comparison) · [Motion vs Anime.js](https://learnwithhasan.com/js-libraries/compare/motion-vs-anime-js/)
- [web.dev: New to the web platform in October 2026](https://web.dev/blog/web-platform-10-2026) (scroll-driven animations Baseline) · [WebKit: Interop 2026](https://webkit.org/?p=17818) (View Transitions)
- [Design Tokens specification reaches first stable version](https://w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/) · [Format Module 2025.10](https://www.designtokens.org/tr/2025.10/)

# UI Overview

Styling stack and shared visual language of the site: minimal monochrome editorial, single-page scroll.

## Stack

Tailwind CSS **v4** (via the `@tailwindcss/vite` plugin) is present, but the design system itself is plain CSS custom properties declared in `src/app.css`:

```css
:root {
  --bg: #f3f1ea;
  --ink: #1c1a17;
  --muted: #75705f;
  --line: #dedad0;
  --surface: #ffffff;
  --surface-2: #e9e5db;
  --surface-3: #ece9e0;
  --soft: #b3ac9c;
  --num: #a49d8e;
}
:root.dark {
  --bg: #121110;
  --ink: #ece9e1;
  --muted: #9a9488;
  --line: #2b2823;
  --surface: #1a1917;
  --surface-2: #24221e;
  --surface-3: #1e1c19;
  --soft: #857f71;
  --num: #8d8677;
}
```

## Global tokens (`src/app.css`)

- Fonts: **Bricolage Grotesque** (body, wght 300–800) and **JetBrains Mono** (mono labels), Google Fonts via `@import`.
- Utility classes: `.mono` (uppercase 0.68rem mono labels), `.wrap` (max-width 78rem, fluid padding).
- `section[id] { scroll-margin-top: 5rem }` (8.5rem ≤820px) for the fixed header.
- Custom `:focus-visible` ring (2px ink), `::selection` using surface-2, reduced-motion media query kills smooth scroll and animations.
- Light/dark swap is purely token-based (`.dark` on `:root`); no `dark:` utilities in the new components.

## Motion conventions

- Hero/about text uses `in:fade` from `svelte/transition` (subtle, 300ms); no large slides.
- Card hover lifts 4px; nav has scroll-spy `.on` state; hero/about copy uses `in:fade`.
- `prefers-reduced-motion` disables all of the above globally.

## Layout composition

Single page: `#home` hero (badge, h1, bio, soft facts card with `dl`), then `#about` (prose + "things I gravitate toward" list, stat + facts cards), `#stack` (chips), `#projects` (6-column bento; single column ≤820px), `#support` (soft thanks card + BTC/ETH `dl` wallet cards with copy buttons), contact CTA, then layout footer. The fixed pill header (brand, anchor nav, theme toggle) stacks into two rows on mobile with horizontally scrollable nav. Semantic landmarks: skip link → `<main id="content">`, `<header>`, `<nav aria-label="Sections">`, sections labelled via `aria-labelledby`, `<article>` per project, `<aside>` for hero facts, `<footer>`; project list is a `<ul>`, wallets a `<dl>`.

## Theming

Dark mode is class-based; the full contract (FOUC script, store sync, `iconDark`) is in [ui/theme.md](theme.md).

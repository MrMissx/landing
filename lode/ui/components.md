# Component Inventory

The 5 shared components in `src/lib/components/`.

| Component            | Mounted         | Purpose                                                     |
| -------------------- | --------------- | ----------------------------------------------------------- |
| `Analytics.svelte`   | layout          | Google Analytics (gtag) injection + SPA pageview tracking   |
| `ThemeToggle.svelte` | layout          | Dark mode button + FOUC head script; updates `isDarkMode`   |
| `Social.svelte`      | `/` hero        | Pill links from `SOCIAL_LINKS`                              |
| `Stack.svelte`       | `/` `#stack`    | Tech-stack chip grid from `STACKS` with icons               |
| `Card.svelte`        | `/` `#projects` | One bento project tile; props spread from a `PROJECT` entry |

## Contracts

### Analytics

Activates only when `env.PUBLIC_GOOGLE_ANALYTICS` is set: injects `googletagmanager.com/gtag.js` in `svelte:head`, shims `window.gtag`, and on route change re-sends `config` with `page_title` + `page_path`. No-ops entirely without the env var.

### ThemeToggle

Inline head script resolves the theme (`localStorage.theme`, falling back to `prefers-color-scheme`) before paint; button toggles the `dark` class on `<html>`, updates the `isDarkMode` store, persists `localStorage.theme`. Tokens flip via `.dark` on `:root`. Details: [ui/theme.md](theme.md).

### Social

`{#each SOCIAL_LINKS}` → pill anchors (`rel="noopener noreferrer nofollow"`, `aria-label`), label text + `↗`.

### Stack

Picks `iconDark` over `icon` when `$isDarkMode`; renders `<img src={...}>` from SVG asset imports. Chips are pill buttons with icon, label, and dot.

### Card

Props: `{ title, description, url, source?, stacks, variant?, span? }`. Root is a `<li class="cell s{span}">` wrapping an `<article>` tile; `variant` (`a`/`b`/`c`/`plain`) picks a surface tone, `span` (2/3/4) controls the 6-column bento footprint on desktop (single column ≤820px). Tags are a `<ul>`; `getParsedSource()` shortens GitHub URLs to `owner/repo`.

## Invariants

- External links always carry `rel="noopener noreferrer"` + `target="_blank"`; social links add `nofollow`.
- Icon/decoration `aria-hidden`; controls have `aria-label`.
- Content never hardcodes in components — it comes from `src/lib/constants/` (see [content/constants.md](../content/constants.md)).
- Colors come from CSS variables in `src/app.css` (`--bg`, `--ink`, `--muted`, `--line`, `--surface*`, `--soft`, `--num`) — no raw hex in components.

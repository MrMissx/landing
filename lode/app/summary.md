# App Shell

How the SvelteKit app is wired: config, adapters, preprocessing, environment, and the global layout.

## Build configuration

SvelteKit config lives in `vite.config.ts` (`sveltekit({ preprocess, adapter })`); there is no `svelte.config.js` since SvelteKit 3. The adapter is **`@sveltejs/adapter-cloudflare`** v10, which builds a Cloudflare Worker with static assets (Cloudflare Pages is no longer supported by the adapter). The Worker name (`landing`), compatibility date, and custom domains (`mrmiss.dev`, `www.mrmiss.dev`) live in `cloudflare.config.ts`; the build output `.cloudflare/` is git- and lint-ignored. Deploy with `bun run deploy` (`vite build && cf deploy --prebuilt`).

Scripts are preprocessed with **`vitePreprocess()`** from `@sveltejs/vite-plugin-svelte`; it delegates TS and `<style lang="scss">`/CSS handling to Vite's pipeline (sass uses its modern compiler by default).

```mermaid
graph TD
  subgraph Layout["+layout.svelte"]
    A[Analytics] --- TT[ThemeToggle]
    CH[children]
    HD[Header pill + scroll-spy] --- FT[Footer]
  end
  L[vite.config.ts] -->|adapter| CF[Cloudflare Worker]
  C[cloudflare.config.ts] -->|name/domains| CF
  CSS[app.css] --> Layout
  E[$app/env/public] --> A
  E --> SEO[OG/Twitter meta]
```

## Environment contract

Public runtime env vars (copy `.env.example` → `.env`):

| Variable                  | Used by                 | Effect when empty                                 |
| ------------------------- | ----------------------- | ------------------------------------------------- |
| `PUBLIC_BASE_URL`         | layout OG `og:url` meta | tag renders with empty content                    |
| `PUBLIC_GOOGLE_ANALYTICS` | `Analytics.svelte`      | gtag script tag and tracking are skipped entirely |

Env vars are declared once in `src/env.ts` with `defineEnvVars` (`public: true`) and imported by name from `$app/env/public` (`PUBLIC_BASE_URL`, `PUBLIC_GOOGLE_ANALYTICS`), never `import.meta.env` or hardcoded values.

## Global layout (`src/routes/+layout.svelte`)

The layout owns all SEO head tags: `<title>` is `Gaung Ramadhan` on `/` and `Gaung Ramadhan | <path>` elsewhere; description, canonical, OG, and Twitter meta are static. It imports `../app.css`, then renders, in order: `Analytics`, a fixed pill header (wordmark, anchor nav, `ThemeToggle`), page children (`{@render children()}`), and a mono footer. A `$effect` adds a scroll listener (header shrink) and an `IntersectionObserver` for scroll-spy nav state; `NAV` lists the section ids. `src/app.css` defines the palette tokens (`--bg`, `--ink`, `--muted`, `--line`, `--surface`, `--surface-2`, `--surface-3`, `--soft`, `--num`) for light and `.dark`, plus base typography (Bricolage Grotesque + JetBrains Mono), `.mono`, `.wrap`, focus ring, reduced-motion handling. See [routes.md](routes.md) and [ui/components.md](../ui/components.md).

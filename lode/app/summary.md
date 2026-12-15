# App Shell

How the SvelteKit app is wired: config, adapters, preprocessing, environment, and the global layout.

## Build configuration

SvelteKit config lives in `vite.config.ts` (`sveltekit({ preprocess, adapter })`); there is no `svelte.config.js` since SvelteKit 3. The adapter is **`@sveltejs/adapter-cloudflare`** and the build output `/ .cloudflare` is git- and lint-ignored. Cloudflare is the sole deploy target.

Scripts are preprocessed with **`vitePreprocess()`** from `@sveltejs/vite-plugin-svelte`; it delegates TS and `<style lang="scss">`/CSS handling to Vite's pipeline (sass uses its modern compiler by default).

```mermaid
graph TD
  subgraph Layout["+layout.svelte"]
    A[Analytics] --- TT[ThemeToggle]
    CH[children] --- SH[ScrollHome]
    NB[NavigationButton] --- HB[HelperButton]
  end
  L[vite.config.ts] -->|adapter| CF[Cloudflare]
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

The layout owns all SEO head tags: `<title>` is `Gaung Ramadhan` on `/` and `Gaung Ramadhan | <path>` elsewhere; description, canonical, OG, and Twitter meta are static. It imports `../app.css`, then renders, in order: `Analytics`, `ThemeToggle`, page children (`{@render children()}`), `ScrollHome`, `NavigationButton`, `HelperButton`. Pages therefore never mount their own navigation chrome — see [routes.md](routes.md) and [ui/components.md](../ui/components.md).

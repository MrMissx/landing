# Routes & Navigation

Route map of the site. The site is a **single page** with in-page section anchors.

## Route map

| Route      | Source                                  | Role                                                                              |
| ---------- | --------------------------------------- | --------------------------------------------------------------------------------- |
| `/`        | `src/routes/+page.svelte`               | One page: `#home` hero, `#about`, `#stack`, `#projects`, `#support`, contact CTA  |
| `/about`   | `src/hooks.server.ts` (301)             | Legacy redirect → `/#about`                                                       |
| `/project` | `src/hooks.server.ts` (301)             | Legacy redirect → `/#projects`                                                    |
| `/support` | `src/hooks.server.ts` (301)             | Legacy redirect → `/#support`                                                     |
| `/privacy` | `src/routes/privacy/+page.svelte`       | Privacy policy page (own URL, linked from the footer); covers Google API data use |
| `*` (404)  | `src/routes/[...notfound]/+page.svelte` | Catch-all; hook rewrites status to 404 and sets security headers                  |

## Navigation contract

`+layout.svelte` renders the fixed pill header with anchor links (`About`, `Stack`, `Work`, `Support`) for the `NAV` array (ids `about`, `stack`, `projects`, `support`). An `IntersectionObserver` in a layout `$effect` sets `active` from the intersecting `section[id]`; the active link gets `.on` and `aria-current`. Sections carry `scroll-margin-top` (`5rem`, `8.5rem` on mobile) so anchors land below the fixed header. Native smooth scrolling only — no custom scroll hijack.

On non-home routes (404) links are prefixed with `/#id`.

## Redirects

`src/hooks.server.ts` maps legacy paths to hash anchors with `redirect(301, …)` before resolving:

```ts
const REDIRECTS: Record<string, string> = {
  "/about": "/#about",
  "/project": "/#projects",
  "/projects": "/#projects",
  "/support": "/#support"
}
```

## Invariants

- Section ids in `+page.svelte` must match the `NAV` ids in `+layout.svelte`; adding a section = add the id to both.
- Old multi-page routes stay redirected, never resurrected as pages.
- Catch-all responses are 404 with security headers.

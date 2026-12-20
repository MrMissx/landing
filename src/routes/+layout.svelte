<script lang="ts">
  import { PUBLIC_BASE_URL } from "$app/env/public"
  import { page } from "$app/state"
  import { browser } from "$app/env"

  import "../app.css"
  import Analytics from "#lib/components/Analytics.svelte"
  import ThemeToggle from "#lib/components/ThemeToggle.svelte"

  let { children } = $props()

  const DESCRIPTION =
    "Gaung Ramadhan (Mr.Miss) — software engineer in Jakarta working across frontend, backend, and devops. Projects, writing, and ways to get in touch."
  const TWITTER_HANDLE = "@mrmissx"
  const name = "Gaung Ramadhan"

  const NAV = [
    { id: "about", label: "About" },
    { id: "stack", label: "Stack" },
    { id: "projects", label: "Work" },
    { id: "support", label: "Support" }
  ]

  let active = $state("home")
  let shrunk = $state(false)

  const title = $derived(
    page.url.pathname === "/" ? name : `${name} | ${page.url.pathname.slice(1) || "404"}`
  )
  const isHome = $derived(page.url.pathname === "/")

  $effect(() => {
    if (!browser) return
    const onScroll = () => (shrunk = window.scrollY > 40)
    onScroll()
    addEventListener("scroll", onScroll, { passive: true })

    const sections = document.querySelectorAll("section[id]")
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) active = e.target.id
        }),
      { rootMargin: "-35% 0px -55% 0px" }
    )
    sections.forEach((s) => io.observe(s))

    return () => {
      removeEventListener("scroll", onScroll)
      io.disconnect()
    }
  })
</script>

<svelte:head>
  <title>{title}</title>

  <meta name="keywords" content="gaung, gaung ramadhan, mrmiss" />
  <meta name="description" content={DESCRIPTION} />
  <link rel="canonical" href={page.url.href} />

  <meta property="og:type" content="article" />
  <meta property="og:title" content="Mr.Miss" />
  <meta property="og:description" content={DESCRIPTION} />
  <meta property="og:url" content={PUBLIC_BASE_URL} />

  <meta name="twitter:card" content="summary" />
  <meta name="twitter:site" content={TWITTER_HANDLE} />
  <meta name="twitter:creator" content={TWITTER_HANDLE} />
  <meta name="twitter:title" content="Mr.Miss" />
  <meta name="twitter:description" content={DESCRIPTION} />
</svelte:head>
<Analytics />

<a class="skip" href="#content">Skip to content</a>

<header class:shrunk>
  <div class="wrap">
    <div class="pill">
      <a class="brand" href="/"><i></i>Mr.Miss</a>
      <nav aria-label="Sections">
        {#each NAV as item (item.id)}
          <a
            href={isHome ? `#${item.id}` : `/#${item.id}`}
            class:on={active === item.id}
            aria-current={active === item.id ? "true" : undefined}
            onclick={() => (active = item.id)}
          >
            {item.label}
          </a>
        {/each}
      </nav>
      <ThemeToggle />
    </div>
  </div>
</header>

<main id="content" tabindex="-1">
  {@render children()}
</main>

<footer>
  <div class="wrap fbar">
    <span>© 2026 Gaung Ramadhan</span>
    <span class="links">
      <a href="https://blog.mrmiss.dev">blog.mrmiss.dev</a>
      <a href="https://status.mrmiss.dev">status.mrmiss.dev</a>
      <a href="/privacy">privacy</a>
      <a href="mailto:hi@mrmiss.dev">hi@mrmiss.dev</a>
    </span>
  </div>
</footer>

<style>
  header {
    position: fixed;
    inset: 0 0 auto;
    z-index: 30;
    padding: 0.8rem 0;
    transition: padding 0.25s;
  }
  header.shrunk {
    padding: 0.4rem 0;
  }
  .skip {
    position: absolute;
    left: -9999px;
    top: 0;
    z-index: 50;
    background: var(--ink);
    color: var(--bg);
    padding: 0.6rem 1rem;
    border-radius: 0 0 0.6rem 0;
  }
  .skip:focus {
    left: 0;
  }
  main:focus {
    outline: none;
  }
  .pill {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    background: var(--surface-3);
    border: 1px solid var(--line);
    border-radius: 999px;
    padding: 0.5rem 0.6rem 0.5rem 1.2rem;
  }
  .brand {
    font-weight: 800;
    letter-spacing: -0.03em;
    font-size: 1.15rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    flex-shrink: 0;
  }
  .brand i {
    width: 0.65rem;
    height: 0.65rem;
    background: var(--ink);
    border-radius: 50%;
    display: block;
  }
  nav {
    display: flex;
    gap: 0.2rem;
    align-items: center;
  }
  nav a {
    padding: 0.45rem 0.9rem;
    border-radius: 999px;
    font-size: 0.8rem;
    color: var(--muted);
    transition:
      background 0.2s,
      color 0.2s;
  }
  nav a:hover,
  nav a.on {
    background: var(--surface);
    color: var(--ink);
  }

  footer {
    padding: 0 0 1.5rem;
    color: var(--muted);
    font-family: "JetBrains Mono", ui-monospace, monospace;
    font-size: 0.68rem;
  }
  .fbar {
    display: flex;
    justify-content: space-between;
    gap: 0.8rem 1.5rem;
    flex-wrap: wrap;
    padding-top: 1rem;
    border-top: 1px solid var(--line);
  }
  .links {
    display: flex;
    gap: 1.2rem;
    flex-wrap: wrap;
  }
  .links a:hover {
    color: var(--ink);
  }

  @media (max-width: 820px) {
    header {
      padding: 0.5rem 0;
    }
    header.shrunk {
      padding: 0.3rem 0;
    }
    .pill {
      flex-wrap: wrap;
      border-radius: 1.2rem;
      padding: 0.55rem 0.6rem 0.55rem 0.9rem;
      gap: 0.4rem;
    }
    nav {
      order: 3;
      width: 100%;
      overflow-x: auto;
      scrollbar-width: none;
      padding-top: 0.2rem;
      gap: 0.1rem;
      -webkit-overflow-scrolling: touch;
    }
    nav::-webkit-scrollbar {
      display: none;
    }
    nav a {
      font-size: 0.76rem;
      padding: 0.5rem 0.8rem;
      white-space: nowrap;
    }
    :global(section[id]) {
      scroll-margin-top: 8.5rem;
    }
  }
</style>

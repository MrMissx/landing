<script lang="ts">
  import { browser } from "$app/env"
  import { page } from "$app/state"
  import { PUBLIC_GOOGLE_ANALYTICS } from "$app/env/public"

  $effect(() => {
    if (browser && PUBLIC_GOOGLE_ANALYTICS) {
      window.dataLayer = window.dataLayer || []
      window.gtag = function gtag(): void {
        window.dataLayer.push(arguments)
      }
      window.gtag("js", new Date())
      window.gtag("config", PUBLIC_GOOGLE_ANALYTICS)
    }
  })

  $effect(() => {
    if (PUBLIC_GOOGLE_ANALYTICS && typeof window.gtag !== "undefined") {
      window.gtag("config", PUBLIC_GOOGLE_ANALYTICS, {
        page_title: document.title,
        page_path: page.url.pathname
      })
    }
  })
</script>

<svelte:head>
  {#if PUBLIC_GOOGLE_ANALYTICS}
    <script async src={`https://www.googletagmanager.com/gtag/js?id=${PUBLIC_GOOGLE_ANALYTICS}`}>
    </script>
  {/if}
</svelte:head>

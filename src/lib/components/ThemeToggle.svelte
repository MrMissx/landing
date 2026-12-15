<script lang="ts">
  import { onMount } from "svelte"
  import { isDarkMode } from "#lib/stores"

  onMount(() => {
    isDarkMode.set(document.documentElement.classList.contains("dark"))
  })

  function toggle() {
    $isDarkMode = !$isDarkMode
    document.documentElement.classList.toggle("dark", $isDarkMode)
    localStorage.theme = $isDarkMode ? "dark" : "light"
  }
</script>

<svelte:head>
  <script>
    // applied before paint to avoid FOUC
    if (
      localStorage.theme === "dark" ||
      (!localStorage.theme && window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  </script>
</svelte:head>

<button type="button" class="dot" onclick={toggle} aria-label="Toggle color theme">
  {#if $isDarkMode}
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path
        stroke-linecap="round"
        d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
      />
    </svg>
  {:else}
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M20.354 15.354A9 9 0 0 1 8.646 3.646 9.003 9.003 0 0 0 12 21a9.003 9.003 0 0 0 8.354-5.646z"
      />
    </svg>
  {/if}
</button>

<style>
  .dot {
    width: 2rem;
    height: 2rem;
    border-radius: 50%;
    background: var(--surface);
    border: 1px solid var(--line);
    color: var(--muted);
    display: grid;
    place-items: center;
    cursor: pointer;
    flex-shrink: 0;
    transition:
      background 0.2s,
      color 0.2s;
  }
  .dot:hover {
    color: var(--ink);
  }
  svg {
    width: 1.05rem;
    height: 1.05rem;
  }
</style>

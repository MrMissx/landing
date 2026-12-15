<script lang="ts">
  import { SOCIAL_LINKS } from "#lib/constants"
</script>

<div class="socials">
  {#each SOCIAL_LINKS as it (it.label)}
    <a href={it.link} rel="noopener noreferrer nofollow" target="_blank" aria-label={it.label}>
      {it.label}<span aria-hidden="true">↗</span>
    </a>
  {/each}
</div>

<style>
  .socials {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  a {
    border: 1px solid var(--line);
    border-radius: 999px;
    padding: 0.35rem 0.85rem;
    font-size: 0.78rem;
    display: inline-flex;
    gap: 0.3rem;
    align-items: center;
    transition: background 0.2s;
  }
  a span {
    color: var(--muted);
    font-size: 0.7rem;
  }
  a:hover {
    background: var(--surface-2);
  }

  @media (max-width: 820px) {
    a {
      padding: 0.5rem 1rem;
    }
  }
</style>

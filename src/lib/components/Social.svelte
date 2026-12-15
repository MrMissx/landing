<script lang="ts">
  import { SOCIAL_LINKS } from "#lib/constants"
</script>

<ul class="socials">
  {#each SOCIAL_LINKS as it (it.label)}
    <li>
      <a href={it.link} rel="noopener noreferrer nofollow" target="_blank">
        {it.label}<span aria-hidden="true">↗</span>
      </a>
    </li>
  {/each}
</ul>

<style>
  .socials {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    list-style: none;
    padding: 0;
    margin: 0;
  }
  li {
    list-style: none;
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

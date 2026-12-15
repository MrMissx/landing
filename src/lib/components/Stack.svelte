<script lang="ts">
  import { STACKS } from "#lib/constants"
  import type { Stack } from "#lib/constants"
  import { isDarkMode } from "#lib/stores"

  function getIcon(it: Stack) {
    if ($isDarkMode && it.iconDark) return it.iconDark
    return it.icon
  }
</script>

<ul class="stackwrap">
  {#each STACKS as it (it.label)}
    <li>
      <a class="chip" href={it.url} rel="noopener noreferrer" target="_blank">
        <img class="ic" src={getIcon(it)} alt="" aria-hidden="true" />
        <span>{it.label}</span>
        <i aria-hidden="true"></i>
      </a>
    </li>
  {/each}
</ul>

<style>
  .stackwrap {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
    list-style: none;
    padding: 0;
    margin: 0;
  }
  li {
    list-style: none;
  }
  .chip {
    border: 1px solid var(--line);
    border-radius: 999px;
    padding: 0.4rem 0.9rem 0.4rem 0.65rem;
    font-weight: 500;
    font-size: 0.85rem;
    background: var(--surface);
    transition:
      background 0.2s,
      transform 0.2s;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
  }
  .chip:hover {
    background: var(--surface-2);
    transform: translateY(-2px);
  }
  .ic {
    width: 1.1rem;
    height: 1.1rem;
    object-fit: contain;
  }
  .chip i {
    width: 0.35rem;
    height: 0.35rem;
    border-radius: 50%;
    background: var(--soft);
    display: block;
  }

  @media (max-width: 820px) {
    .chip {
      padding: 0.55rem 1.05rem 0.55rem 0.75rem;
    }
  }
</style>

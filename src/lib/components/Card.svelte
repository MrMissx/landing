<script lang="ts">
  interface Props {
    title: string
    description: string
    url: string
    source?: string
    stacks: string[]
    variant?: "a" | "b" | "c" | "plain"
    wide?: boolean
    span?: 2 | 3 | 4
  }
  let {
    title,
    description,
    url,
    source,
    stacks,
    variant = "plain",
    wide = false,
    span = 2
  }: Props = $props()

  const getParsedSource = () => {
    if (!source) return ""
    if (source.includes("github.com")) {
      const pattern = /^(?:https?:\/\/)?(?:www\.)?github\.com\/([\S]+)\/([\S]+)$/
      const match = source.match(pattern)
      if (match) return `${match[1]}/${match[2]}`
    }
    return source
  }
</script>

<article class="tile {variant} s{span}" class:wide>
  <a class="th" href={url} rel="noopener noreferrer" target="_blank">
    <h3>{title}</h3>
    <span class="arrow" aria-hidden="true">↗</span>
  </a>
  <p>{description}</p>
  <div class="meta">
    <div class="tags">
      {#each stacks as stack (stack)}
        <span>{stack}</span>
      {/each}
    </div>
    {#if source}
      <a class="src" href={source} rel="noopener noreferrer" target="_blank">
        {getParsedSource()} ↗
      </a>
    {/if}
  </div>
</article>

<style>
  .tile {
    grid-column: span 2;
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: 1.2rem;
    padding: 1.4rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    min-height: 15rem;
    transition:
      transform 0.25s,
      background 0.25s;
  }
  .tile.wide {
    grid-column: span 3;
  }
  .tile.s2 {
    grid-column: span 2;
  }
  .tile.s3 {
    grid-column: span 3;
  }
  .tile.s4 {
    grid-column: span 4;
  }
  .tile.a {
    background: var(--surface-2);
  }
  .tile.b {
    background: var(--bg);
  }
  .tile.c {
    background: var(--surface-3);
  }
  .tile:hover {
    transform: translateY(-4px);
    background: var(--surface-2);
  }
  .th {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 1rem;
  }
  h3 {
    font-size: clamp(1.2rem, 2vw, 1.6rem);
    font-weight: 800;
    letter-spacing: -0.03em;
    line-height: 1;
  }
  .arrow {
    font-size: 1.2rem;
    color: var(--muted);
    transition:
      transform 0.25s,
      color 0.25s;
  }
  .tile:hover .arrow {
    transform: translate(3px, -3px);
    color: var(--ink);
  }
  p {
    font-size: 0.88rem;
    color: var(--muted);
    max-width: 26rem;
  }
  .meta {
    margin-top: auto;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
  }
  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
  }
  .tags span {
    font-family: "JetBrains Mono", ui-monospace, monospace;
    font-size: 0.62rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    border: 1px solid var(--line);
    border-radius: 999px;
    padding: 0.2rem 0.55rem;
    color: var(--muted);
  }
  .src {
    font-family: "JetBrains Mono", ui-monospace, monospace;
    font-size: 0.65rem;
    color: var(--muted);
  }
  .src:hover {
    color: var(--ink);
    text-decoration: underline;
  }

  @media (max-width: 820px) {
    .tile,
    .tile.wide,
    .tile.s2,
    .tile.s3,
    .tile.s4 {
      grid-column: span 1;
      min-height: 0;
    }
  }
</style>

<script lang="ts">
  import { fade } from "svelte/transition"

  import Card from "#lib/components/Card.svelte"
  import Social from "#lib/components/Social.svelte"
  import Stack from "#lib/components/Stack.svelte"
  import { PROJECT, STACKS } from "#lib/constants"

  const WALLETS = [
    { label: "Bitcoin", address: "bc1qk43zcj7yzlwdj5xg6xsj5frqt7cqx8jkqwxmpq" },
    { label: "Ethereum", address: "0x72599B85431728A4e2AD73826Cc076fBD689335D" }
  ]

  const TILE: Record<number, { variant: "a" | "b" | "c" | "plain"; span: 2 | 3 | 4 }> = {
    0: { variant: "a", span: 3 },
    1: { variant: "b", span: 3 },
    2: { variant: "c", span: 4 },
    3: { variant: "plain", span: 2 },
    4: { variant: "plain", span: 2 },
    5: { variant: "plain", span: 2 },
    6: { variant: "a", span: 2 }
  }

  let copied = $state("")

  async function copy(address: string, label: string) {
    try {
      await navigator.clipboard.writeText(address)
      copied = label
      setTimeout(() => (copied = ""), 2000)
    } catch {
      copied = ""
    }
  }
</script>

<section class="hero" id="home" aria-labelledby="hero-title">
  <div class="wrap">
    <div class="topl">
      <p class="tag mono"><i aria-hidden="true"></i> Software engineer · Jakarta, ID</p>
    </div>
    <h1 id="hero-title">
      Gaung<br />
      <span class="l2"><em>Ramadhan</em><span class="pill">aka Mr.Miss</span></span>
    </h1>
    <div class="row2">
      <div>
        <p class="bio">
          <b>Software engineer</b> who's comfortable from frontend all the way to backend — backend's
          my favorite, and I'm no stranger to devops. I spend my days building things, breaking them,
          then fixing them again.
        </p>
        <Social />
      </div>
      <aside class="infocard" aria-label="Quick facts">
        <p class="mono muted">Currently</p>
        <p class="big">Building things,<br />breaking things.</p>
        <dl class="grid">
          <div>
            <dt>Role</dt>
            <dd>Software Engineer</dd>
          </div>
          <div>
            <dt>Focus</dt>
            <dd>Backend · DevOps</dd>
          </div>
          <div>
            <dt>Mood</dt>
            <dd>Shipping, then breaking it.</dd>
          </div>
          <div>
            <dt>Excuse</dt>
            <dd>Works on my machine.</dd>
          </div>
        </dl>
        <a href="https://blog.mrmiss.dev">Read the blog <span aria-hidden="true">↗</span></a>
      </aside>
    </div>
  </div>
</section>

<section id="about" aria-labelledby="about-title">
  <div class="wrap">
    <div class="shead">
      <div class="l">
        <span class="no" aria-hidden="true">01</span>
        <h2 id="about-title">About me</h2>
      </div>
      <span class="r">a little about me</span>
    </div>
    <div class="aboutgrid">
      <div class="aboutcopy" in:fade={{ duration: 300 }}>
        <p><b>Hey there — welcome in, and thanks for dropping by.</b></p>
        <p>
          I'm a software engineer based in Indonesia, and I'm comfortable wherever the work lands —
          frontend when the design needs building, backend when I get to pick, and devops when the
          servers decide to act up. Backend's where I feel most at home: APIs, bots, databases, and
          the occasional late-night deploy I'll probably regret touching.
        </p>
        <p>
          My workflow these days leans heavily on vibe coding and AI maxxing — I prompt, the agents
          do the typing, and I still read every diff before it ships. Mostly. It's a fun way to
          build, and it frees me up for the parts I actually enjoy: figuring out how things fit
          together and keeping them running smoothly.
        </p>
        <p>
          Wanna see what I'm up to? My <a href="https://blog.mrmiss.dev">blog</a> is where I write
          about whatever catches my attention — sometimes tech, often just random thoughts. And if
          you'd rather just say hi, feel free to reach out — contact info's on the
          <a href="#home">home page</a>. Always happy to talk shop, swap ideas, or hear about
          whatever you're building.
        </p>
      </div>
      <p class="stat">
        <span class="n">{STACKS.length}+</span>
        tools I actually reach for on the daily — from Python and Go to Docker and Traefik.
      </p>
    </div>
  </div>
</section>

<section id="stack" aria-labelledby="stack-title">
  <div class="wrap">
    <div class="shead">
      <div class="l">
        <span class="no" aria-hidden="true">02</span>
        <h2 id="stack-title">My tech stack</h2>
      </div>
      <span class="r">what I use daily</span>
    </div>
    <Stack />
  </div>
</section>

<section id="projects" aria-labelledby="projects-title">
  <div class="wrap">
    <div class="shead">
      <div class="l">
        <span class="no" aria-hidden="true">03</span>
        <h2 id="projects-title">Featured projects</h2>
      </div>
      <span class="r">things I shipped</span>
    </div>
    <ul class="bento">
      {#each PROJECT as it, i (it.title)}
        <Card {...it} variant={TILE[i]?.variant ?? "plain"} span={TILE[i]?.span ?? 2} />
      {/each}
    </ul>
  </div>
</section>

<section id="support" aria-labelledby="support-title">
  <div class="wrap">
    <div class="shead">
      <div class="l">
        <span class="no" aria-hidden="true">04</span>
        <h2 id="support-title">Support me</h2>
      </div>
      <span class="r">keeps the server bills paid</span>
    </div>
    <div class="sup">
      <div class="card soft">
        <p class="mono muted">Thanks for stopping by</p>
        <p class="lead">
          If you like what I put out, a little support helps keep these projects running — and, yes,
          it genuinely goes toward the server bills. Every bit counts.
        </p>
      </div>
      <dl class="wallets">
        {#each WALLETS as w (w.label)}
          <div class="card">
            <dt class="mono muted">{w.label}</dt>
            <dd><code class="addr">{w.address}</code></dd>
            <dd>
              <button type="button" class="copy" onclick={() => copy(w.address, w.label)}>
                {copied === w.label ? "Copied ✓" : "Copy address"}
              </button>
            </dd>
          </div>
        {/each}
      </dl>
    </div>
    <p class="sr" aria-live="polite">{copied ? `${copied} address copied` : ""}</p>
  </div>
</section>

<section class="ctaWrap" aria-labelledby="cta-title">
  <div class="wrap">
    <div class="fcta">
      <p class="mono muted">Say hello — don't be a stranger</p>
      <h2 id="cta-title">Let's build<br />something.</h2>
      <a class="btn" href="mailto:hi@mrmiss.dev">hi@mrmiss.dev <span aria-hidden="true">↗</span></a>
    </div>
  </div>
</section>

<style>
  .muted {
    color: var(--muted);
  }
  .sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }

  .hero {
    padding: clamp(7.5rem, 14vh, 10rem) 0 1rem;
  }
  .topl {
    display: flex;
    margin-bottom: 1.2rem;
  }
  .tag {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: 999px;
    padding: 0.3rem 0.9rem;
    transform: rotate(-2deg);
  }
  .tag i {
    width: 0.45rem;
    height: 0.45rem;
    background: var(--ink);
    border-radius: 50%;
    display: block;
  }
  h1 {
    font-weight: 800;
    font-size: clamp(2.4rem, 6.5vw, 5.4rem);
    line-height: 0.9;
    letter-spacing: -0.045em;
    text-transform: uppercase;
  }
  h1 .l2 {
    display: flex;
    align-items: center;
    gap: clamp(0.6rem, 2vw, 1.5rem);
    flex-wrap: wrap;
  }
  h1 em {
    font-style: normal;
    color: var(--num);
  }
  h1 .pill {
    font-size: clamp(0.95rem, 2.1vw, 1.55rem);
    font-weight: 600;
    letter-spacing: -0.015em;
    text-transform: none;
    background: var(--surface-2);
    border: 1px solid var(--line);
    color: var(--ink);
    border-radius: 999px;
    padding: 0.4em 0.85em;
    line-height: 1;
    transform: rotate(3deg);
    display: inline-block;
  }
  .row2 {
    display: grid;
    grid-template-columns: 1.3fr 1fr;
    gap: 1.5rem;
    margin-top: 2.5rem;
    align-items: start;
  }
  .bio {
    font-size: clamp(1rem, 1.5vw, 1.15rem);
    color: var(--muted);
    max-width: 34rem;
    margin-bottom: 1.4rem;
  }
  .bio b {
    color: var(--ink);
    font-weight: 700;
  }
  .infocard {
    background: var(--surface-2);
    border: 1px solid var(--line);
    color: var(--ink);
    border-radius: 1.2rem;
    padding: 1.4rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    transform: rotate(1deg);
  }
  .infocard .big {
    font-size: clamp(1.5rem, 2.8vw, 2.2rem);
    font-weight: 800;
    line-height: 1;
    letter-spacing: -0.03em;
  }
  .infocard .grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.8rem;
    border-top: 1px solid var(--line);
    padding-top: 1rem;
  }
  .infocard dt {
    font-size: 0.72rem;
    color: var(--muted);
  }
  .infocard dd {
    font-weight: 700;
    font-size: 0.9rem;
    margin: 0.15rem 0 0;
    color: var(--ink);
  }
  .infocard a {
    background: var(--ink);
    color: var(--bg);
    border-radius: 999px;
    padding: 0.6rem 1rem;
    font-weight: 700;
    font-size: 0.85rem;
    text-align: center;
    transition: transform 0.2s;
  }
  .infocard a:hover {
    transform: translateY(-2px);
  }

  section {
    padding: clamp(3rem, 7vw, 5rem) 0;
  }
  .shead {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 1rem;
    margin-bottom: 2.2rem;
    border-bottom: 1px solid var(--line);
    padding-bottom: 1rem;
    flex-wrap: wrap;
  }
  .shead .l {
    display: flex;
    align-items: baseline;
    gap: 0.9rem;
  }
  .shead .no {
    font-weight: 800;
    font-size: clamp(1.2rem, 2.2vw, 1.8rem);
    letter-spacing: -0.03em;
    color: var(--num);
  }
  .shead h2 {
    font-weight: 800;
    font-size: clamp(1.6rem, 3.4vw, 2.6rem);
    letter-spacing: -0.04em;
    line-height: 0.95;
  }
  .shead .r {
    font-family: "JetBrains Mono", ui-monospace, monospace;
    font-size: 0.68rem;
    color: var(--muted);
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  .aboutgrid {
    display: grid;
    grid-template-columns: 1.4fr 1fr;
    gap: 2rem 4rem;
  }
  .aboutgrid p {
    font-size: 1.02rem;
    color: var(--muted);
    max-width: 38rem;
    margin-bottom: 1rem;
    text-wrap: pretty;
  }
  .aboutgrid p b {
    color: var(--ink);
    font-weight: 700;
  }
  .aboutgrid a {
    border-bottom: 1px solid var(--soft);
    font-weight: 500;
    color: var(--ink);
  }
  .aboutgrid a:hover {
    border-color: var(--ink);
  }
  .aboutgrid .stat {
    background: var(--surface-2);
    border: 1px solid var(--line);
    border-radius: 1.2rem;
    padding: 1.4rem;
    transform: rotate(-1deg);
    height: max-content;
    margin-bottom: 0;
    font-size: 0.85rem;
  }
  .stat .n {
    display: block;
    font-size: clamp(2.4rem, 4.5vw, 3.6rem);
    font-weight: 800;
    letter-spacing: -0.05em;
    line-height: 0.9;
    color: var(--ink);
    margin-bottom: 0.4rem;
  }
  .bento {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 1rem;
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .sup {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }
  .card {
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: 1.2rem;
    padding: 1.4rem;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
  }
  .card.soft {
    background: var(--surface-2);
    grid-column: 1 / -1;
    gap: 0.4rem;
  }
  .lead {
    font-size: 1.02rem;
    max-width: 44rem;
  }
  .wallets {
    display: contents;
  }
  .card dt {
    font-size: 0.68rem;
  }
  .card dd {
    margin: 0;
  }
  .addr {
    font-size: 0.82rem;
    overflow-wrap: anywhere;
    font-family: "JetBrains Mono", ui-monospace, monospace;
  }
  .copy {
    align-self: flex-start;
    border: 1px solid var(--line);
    background: none;
    border-radius: 999px;
    padding: 0.35rem 0.9rem;
    font-family: "JetBrains Mono", ui-monospace, monospace;
    font-size: 0.64rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    cursor: pointer;
    color: var(--muted);
    transition:
      background 0.2s,
      color 0.2s,
      border-color 0.2s;
  }
  .copy:hover {
    background: var(--ink);
    border-color: var(--ink);
    color: var(--bg);
  }

  .ctaWrap {
    padding-bottom: 2.5rem;
  }
  .fcta {
    background: var(--surface-2);
    border: 1px solid var(--line);
    border-radius: 1.5rem;
    padding: clamp(2rem, 6vw, 3.5rem);
    text-align: center;
  }
  .fcta h2 {
    font-size: clamp(1.8rem, 4.4vw, 3.2rem);
    font-weight: 800;
    letter-spacing: -0.04em;
    line-height: 0.95;
    margin: 0.9rem 0 1.4rem;
  }
  .fcta .btn {
    display: inline-block;
    background: var(--ink);
    color: var(--bg);
    border-radius: 999px;
    padding: 0.85rem 1.5rem;
    font-weight: 800;
    font-size: 0.95rem;
    transition: transform 0.2s;
  }
  .fcta .btn:hover {
    transform: scale(1.04);
  }

  @media (max-width: 820px) {
    .hero {
      padding-top: 8.5rem;
    }
    .row2 {
      grid-template-columns: 1fr;
    }
    .infocard {
      transform: none;
    }
    .aboutgrid {
      grid-template-columns: 1fr;
      gap: 1.5rem;
    }
    .stat {
      transform: none;
    }
    .bento {
      grid-template-columns: 1fr;
    }
    .sup {
      grid-template-columns: 1fr;
    }
  }
</style>

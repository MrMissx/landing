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
    4: { variant: "plain", span: 4 },
    5: { variant: "a", span: 2 }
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

<section class="hero" id="home">
  <div class="wrap">
    <div class="topl">
      <span class="tag mono"><i></i> Software engineer · Jakarta, ID</span>
      <span class="mono muted">Portfolio 2026 — v4</span>
    </div>
    <h1>
      Gaung<br />
      <span class="l2"><em>Ramadhan</em><span class="pill">aka Mr.Miss</span></span>
    </h1>
    <div class="row2">
      <div>
        <p class="bio">
          <b>Frontend to backend</b> — backend's my favorite, and I'm no stranger to devops. Creating
          bugs and breaking things every day.
        </p>
        <Social />
      </div>
      <div class="infocard">
        <div class="mono muted">Currently</div>
        <div class="big">Building things,<br />breaking things.</div>
        <div class="grid">
          <div>Role<b>Software Engineer</b></div>
          <div>Focus<b>Backend · DevOps</b></div>
          <div>Timezone<b>UTC+7</b></div>
          <div>Status<b>Open to work</b></div>
        </div>
        <a href="https://blog.mrmiss.dev">Read the blog ↗</a>
      </div>
    </div>
  </div>
  <div class="ticker" aria-hidden="true">
    <div>
      <span>Software engineer <b>✳</b></span><span>Backend &amp; DevOps <b>✳</b></span><span>
        Jakarta, Indonesia <b>✳</b>
      </span><span>Open to work <b>✳</b></span><span>Software engineer <b>✳</b></span><span>
        Backend &amp; DevOps <b>✳</b>
      </span><span>Jakarta, Indonesia <b>✳</b></span><span>Open to work <b>✳</b></span>
    </div>
  </div>
</section>

<section id="about">
  <div class="wrap">
    <div class="shead">
      <div class="l">
        <span class="no">01</span>
        <h2>About me</h2>
      </div>
      <span class="r">who is gaung?</span>
    </div>
    <div class="aboutgrid">
      <div in:fade={{ duration: 300 }}>
        <p><b>Hi there — greetings, thanks for dropping by.</b></p>
        <p>
          I'm a Software Engineer from Indonesia. From frontend to backend, I've got it covered.
          Backend's my favorite, and I'm no stranger to devops.
        </p>
        <p>
          Wanna see what I'm up to? Check out my <a href="https://blog.mrmiss.dev">blog</a>. Feel
          free to reach out — contact info's on the <a href="#home">home page</a>.
        </p>
      </div>
      <div class="stat">
        <div class="n">{STACKS.length}+</div>
        <p>tools in my everyday stack — from Python and Go to Docker and Traefik.</p>
      </div>
    </div>
  </div>
</section>

<section id="stack">
  <div class="wrap">
    <div class="shead">
      <div class="l">
        <span class="no">02</span>
        <h2>My tech stack</h2>
      </div>
      <span class="r">what I use daily</span>
    </div>
    <Stack />
  </div>
</section>

<section id="projects">
  <div class="wrap">
    <div class="shead">
      <div class="l">
        <span class="no">03</span>
        <h2>Featured projects</h2>
      </div>
      <span class="r">six things I shipped</span>
    </div>
    <div class="bento">
      {#each PROJECT as it, i (it.title)}
        <Card {...it} variant={TILE[i]?.variant ?? "plain"} span={TILE[i]?.span ?? 2} />
      {/each}
    </div>
  </div>
</section>

<section id="support">
  <div class="wrap">
    <div class="shead">
      <div class="l">
        <span class="no">04</span>
        <h2>Support me</h2>
      </div>
      <span class="r">pays the server bills</span>
    </div>
    <div class="sup">
      <div class="card soft">
        <div>
          <div class="mono muted">Thanks for stopping by</div>
          <p class="lead">
            Your support helps keep my projects running — and, yes, it even pays my server bills.
            Every little bit counts.
          </p>
        </div>
        <div class="links">
          <a href="https://saweria.co/mrmiss" rel="nofollow" target="_blank">Saweria ↗</a>
          <a href="https://www.paypal.me/gaungr" rel="nofollow" target="_blank">PayPal ↗</a>
        </div>
      </div>
      {#each WALLETS as w (w.label)}
        <div class="card">
          <span class="mono muted">{w.label}</span>
          <span class="addr">{w.address}</span>
          <button class="copy" onclick={() => copy(w.address, w.label)}>
            {copied === w.label ? "Copied ✓" : "Copy address"}
          </button>
        </div>
      {/each}
      <span class="sr" aria-live="polite">{copied ? `${copied} address copied` : ""}</span>
    </div>
  </div>
</section>

<section class="ctaWrap">
  <div class="wrap">
    <div class="fcta">
      <div class="mono muted">Say hello — don't be a stranger</div>
      <h2>Let's build<br />something.</h2>
      <a class="btn" href="mailto:hi@mrmiss.dev">hi@mrmiss.dev ↗</a>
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
    padding: clamp(7.5rem, 14vh, 10rem) 0 2.5rem;
  }
  .topl {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 1.2rem;
    flex-wrap: wrap;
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
    font-size: clamp(0.75rem, 1.4vw, 1.1rem);
    font-weight: 500;
    letter-spacing: -0.01em;
    text-transform: none;
    background: var(--surface-2);
    border: 1px solid var(--line);
    color: var(--ink);
    border-radius: 999px;
    padding: 0.35em 0.8em;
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
    max-width: 32rem;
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
    font-size: 0.75rem;
    border-top: 1px solid var(--line);
    padding-top: 1rem;
    color: var(--muted);
  }
  .infocard .grid b {
    display: block;
    font-weight: 700;
    font-size: 0.9rem;
    margin-top: 0.15rem;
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

  .ticker {
    border-block: 1px solid var(--line);
    overflow: hidden;
    white-space: nowrap;
    padding: 0.6rem 0;
    margin-top: 2.5rem;
  }
  .ticker div {
    display: inline-block;
    animation: slide 28s linear infinite;
    font-weight: 700;
    font-size: 0.92rem;
    letter-spacing: -0.01em;
    text-transform: uppercase;
  }
  .ticker span {
    padding: 0 1.2rem;
  }
  .ticker b {
    color: var(--soft);
    font-weight: 500;
  }
  @keyframes slide {
    to {
      transform: translateX(-50%);
    }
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
  }
  .aboutgrid p b {
    color: var(--ink);
    font-weight: 700;
  }
  .aboutgrid a {
    border-bottom: 1px solid var(--num);
    font-weight: 500;
    color: var(--ink);
  }
  .aboutgrid a:hover {
    border-color: var(--ink);
  }
  .stat {
    background: var(--surface-2);
    border: 1px solid var(--line);
    border-radius: 1.2rem;
    padding: 1.4rem;
    transform: rotate(-1deg);
    height: max-content;
  }
  .stat .n {
    font-size: clamp(2.4rem, 4.5vw, 3.6rem);
    font-weight: 800;
    letter-spacing: -0.05em;
    line-height: 0.9;
  }
  .stat p {
    color: var(--muted);
    font-size: 0.85rem;
    margin-top: 0.4rem;
  }

  .bento {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 1rem;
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
    gap: 1rem;
  }
  .card.soft {
    background: var(--surface-2);
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }
  .lead {
    margin-top: 0.5rem;
    font-size: 1.02rem;
    max-width: 28rem;
  }
  .card.soft .links {
    display: flex;
    flex-direction: column;
    gap: 0.7rem;
  }
  .card.soft .links a {
    background: var(--surface);
    border: 1px solid var(--line);
    color: var(--ink);
    border-radius: 999px;
    padding: 0.7rem 1rem;
    font-weight: 700;
    text-align: center;
    transition:
      background 0.2s,
      color 0.2s;
  }
  .card.soft .links a:hover {
    background: var(--ink);
    color: var(--bg);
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
    .card.soft {
      grid-template-columns: 1fr;
    }
  }
</style>

<section class="nf">
  <div class="wrap">
    <div class="mono muted">04 / 04</div>
    <h1>404</h1>
    <p>
      The page you are looking for does not exist. It may have been moved, or removed altogether.
      Perhaps you can return to the site's <a href="/">homepage</a> and see if you can find what you are
      looking for.
    </p>
    <a class="btn" href="/">Back home ↗</a>
  </div>
</section>

<style>
  .nf {
    min-height: 100svh;
    display: flex;
    align-items: center;
    padding: 7rem 0 3rem;
  }
  .muted {
    color: var(--muted);
  }
  h1 {
    font-weight: 800;
    font-size: clamp(4rem, 14vw, 10rem);
    letter-spacing: -0.05em;
    line-height: 0.9;
    margin: 1rem 0;
    color: var(--num);
  }
  p {
    max-width: 32rem;
    color: var(--muted);
    margin-bottom: 1.6rem;
  }
  p a {
    color: var(--ink);
    text-decoration: underline;
  }
  .btn {
    display: inline-block;
    background: var(--ink);
    color: var(--bg);
    border-radius: 999px;
    padding: 0.75rem 1.3rem;
    font-weight: 700;
    font-size: 0.9rem;
  }
</style>

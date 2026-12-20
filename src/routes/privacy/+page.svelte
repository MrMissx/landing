<script lang="ts">
  const EFFECTIVE = "December 20, 2026"
  const CONTACT = "hi@mrmiss.dev"
</script>

<section class="privacy">
  <div class="wrap">
    <div class="mono muted">Legal / Privacy</div>
    <h1>Privacy Policy</h1>
    <p class="lede">
      Effective date: {EFFECTIVE}. This policy covers mrmiss.dev and the personal apps and bots
      operated by Gaung Ramadhan (“Mr.Miss”, “I”, “me”), including Hermes Agent and the tools listed
      on this site.
    </p>

    <h2>What this is</h2>
    <p>
      Everything here runs as a personal, self-hosted setup. Most data stays on servers I own and
      whichever app you are using acts on my own accounts or on data you send it directly.
    </p>

    <h2>Google user data</h2>
    <p>
      When you authorize one of my apps with a Google account, it requests only the scopes shown on
      the consent screen — for Hermes Agent that can include Gmail (read, modify, send), Google
      Drive, Google Calendar, Google Docs, Google Sheets, Google Tasks and Google Contacts
      (read-only).
    </p>
    <p>That data is used solely to carry out the action you asked for, for example:</p>
    <ul>
      <li>Reading, searching, drafting or sending email you request.</li>
      <li>Reading or writing calendar events, documents, sheets and tasks.</li>
      <li>Reading contacts to resolve a recipient or a person you named.</li>
      <li>Reading or writing files in Drive that you point the app at.</li>
    </ul>
    <p>
      OAuth tokens are stored on infrastructure I control, are never shared, sold or used for
      advertising, and no human other than me reads the data. The data is not used to train or fine
      tune AI models, and is not transferred to third parties except as needed to run the service
      (for example, the model provider that processes the request) or when required by law.
    </p>
    <p>
      My use of information received from Google APIs adheres to the
      <a
        href="https://developers.google.com/terms/api-services-user-data-policy"
        target="_blank"
        rel="noopener noreferrer"
      >
        Google API Services User Data Policy
      </a>, including the Limited Use requirements.
    </p>

    <h2>Retention and deletion</h2>
    <p>
      Data pulled from Google is kept only as long as it is needed for the task, in the app's local
      database, logs and chat history. You can revoke access at any time from your
      <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">
        Google account permissions
      </a>, and ask me to delete anything stored by emailing
      <a href="mailto:hi@mrmiss.dev">{CONTACT}</a>.
    </p>

    <h2>Telegram bots and other services</h2>
    <p>
      Bots such as Anjani store the Telegram identifiers, settings and message content needed to
      run. The details for that service live in the
      <a href="https://userbotindo.com/privacy" target="_blank" rel="noopener noreferrer">
        UserbotIndo privacy policy
      </a>. Other small tools (for example the pastebin and bill-splitting app) store only the
      content you submit plus basic request logs.
    </p>

    <h2>Cookies and analytics</h2>
    <p>
      This site uses no tracking cookies. It uses privacy-friendly page analytics to count visits.
      No data is sold or shared.
    </p>

    <h2>Changes</h2>
    <p>Any change is posted on this page with an updated effective date.</p>

    <h2>Contact</h2>
    <p>
      Questions or requests: <a href="mailto:hi@mrmiss.dev">{CONTACT}</a>.
    </p>

    <a class="btn" href="/">Back home ↗</a>
  </div>
</section>

<style>
  .privacy {
    padding: 8rem 0 4rem;
    max-width: 46rem;
  }
  .muted {
    color: var(--muted);
  }
  h1 {
    font-weight: 800;
    font-size: clamp(2.4rem, 7vw, 4rem);
    letter-spacing: -0.04em;
    line-height: 1;
    margin: 0.8rem 0 1.2rem;
  }
  h2 {
    font-weight: 700;
    font-size: 1.05rem;
    letter-spacing: -0.01em;
    margin: 2.2rem 0 0.6rem;
  }
  p,
  li {
    color: var(--muted);
  }
  .lede {
    color: var(--ink);
  }
  ul {
    list-style: disc;
    padding-left: 1.2rem;
    display: grid;
    gap: 0.3rem;
    margin: 0.4rem 0 0.8rem;
  }
  p + p {
    margin-top: 0.8rem;
  }
  a {
    color: var(--ink);
    text-decoration: underline;
  }
  .btn {
    display: inline-block;
    margin-top: 2.4rem;
    background: var(--ink);
    color: var(--bg);
    border-radius: 999px;
    padding: 0.75rem 1.3rem;
    font-weight: 700;
    font-size: 0.9rem;
    text-decoration: none;
  }
</style>

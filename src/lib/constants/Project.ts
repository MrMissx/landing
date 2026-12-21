interface Project {
  title: string
  description: string
  stacks: string[]
  url: string
  source?: string
}

export const PROJECT: Project[] = [
  {
    title: "Stashbin",
    description:
      "An open-source pastebin with zero trust built in: optional browser encryption means the server can't read.",
    stacks: ["Go", "htmx", "PostgreSQL"],
    url: "https://stashbin.xyz",
    source: "https://github.com/mrmissx/stashbin"
  },
  {
    title: "Split Bill",
    description: "Split a bill fairly among friends — quick, no fuss.",
    stacks: ["SvelteKit", "Tailwind CSS", "Cloudflare Workers"],
    url: "https://splitbill.mrmiss.dev",
    source: "https://github.com/MrMissx/split-bill"
  },
  {
    title: "Landing Page",
    description: "My personal landing page — the one you're reading right now.",
    stacks: ["Svelte kit", "Tailwind CSS"],
    url: "https://mrmiss.dev",
    source: "https://github.com/mrmissx/landing"
  },
  {
    title: "Anjani",
    description: "A Telegram management bot that helps keep groups running smoothly.",
    stacks: ["Python", "Mongo DB"],
    url: "https://t.me/dAnjani_bot",
    source: "https://github.com/userbotindo/anjani"
  },
  {
    title: "userbotindo.com",
    description: "The userbotindo.com site, with a dashboard wired in to manage Anjani.",
    stacks: ["Next.js", "daisyUI"],
    url: "https://userbotindo.com"
  },
  {
    title: "Telegram Forwarder",
    description: "A Telegram bot that forwards messages from channels and groups.",
    stacks: ["Python"],
    url: "https://github.com/mrmissx/Telegram_Forwarder",
    source: "https://github.com/mrmissx/Telegram_Forwarder"
  },
  {
    title: "Spam Detection API",
    description:
      "A spam-detection API trained on real Telegram messages to catch and block spam before it lands.",
    stacks: ["Python", "PostgreSQL"],
    url: "https://github.com/userbotindo/api-docs"
  }
]

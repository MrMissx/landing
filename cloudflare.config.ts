import { defineConfig } from "cf/config"

export default defineConfig({
  worker: {
    name: "landing",
    compatibilityDate: "2026-12-15",
    domains: ["mrmiss.dev", "www.mrmiss.dev"],
    workersDev: true
  }
})

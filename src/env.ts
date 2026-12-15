import { defineEnvVars } from "@sveltejs/kit/env"

export const variables = defineEnvVars({
  PUBLIC_BASE_URL: { public: true, schema: (value) => value ?? "" },
  PUBLIC_GOOGLE_ANALYTICS: { public: true, schema: (value) => value ?? "" }
})

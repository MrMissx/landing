import js from "@eslint/js"
import prettier from "eslint-config-prettier"
import svelte from "eslint-plugin-svelte"
import globals from "globals"
import ts from "typescript-eslint"

export default ts.config(
  js.configs.recommended,
  ts.configs.recommended,
  svelte.configs.recommended,
  prettier,
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node
      }
    }
  },
  {
    files: ["**/*.svelte"],
    languageOptions: {
      parserOptions: {
        parser: ts.parser,
        extraFileExtensions: [".svelte"]
      }
    }
  },
  {
    rules: {
      "@typescript-eslint/no-inferrable-types": "off",
      // No base path is configured, so plain hrefs/goto() are valid.
      "svelte/no-navigation-without-resolve": "off"
    }
  },
  {
    ignores: [
      "node_modules/**",
      ".svelte-kit/**",
      "build/**",
      "package/**",
      ".cloudflare/**",
      ".env",
      ".env.*"
    ]
  }
)

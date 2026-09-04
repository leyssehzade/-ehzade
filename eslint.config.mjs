import { defineConfig, globalIgnores } from "eslint/config"
import nextCoreWebVitals from "eslint-config-next/core-web-vitals"
import nextTypeScript from "eslint-config-next/typescript"

export default defineConfig([
  ...nextCoreWebVitals,
  ...nextTypeScript,
  globalIgnores([
    ".next/**",
    ".open-next/**",
    ".wrangler/**",
    "coverage/**",
    "cloudflare-env.d.ts",
    "next-env.d.ts",
    "app.js",
    "before-after-slider.js",
    "server.js",
    "stores.js",
    "js/**",
  ]),
])

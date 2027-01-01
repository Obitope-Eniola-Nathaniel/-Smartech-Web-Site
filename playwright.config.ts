import { defineConfig } from "@playwright/test";

// Own port, so tests never run against another project. Set SITE to test a deployment instead.
const local = "http://localhost:3210";

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 90_000,
  use: { baseURL: process.env.SITE ?? local },
  webServer: process.env.SITE ? undefined : { command: "npx next start -p 3210", url: local, reuseExistingServer: true },
});

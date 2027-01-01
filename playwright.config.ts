import { defineConfig } from "@playwright/test";

// A port of its own, so tests never run against another project's dev server.
const url = "http://localhost:3210";

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60_000,
  use: { baseURL: url },
  webServer: { command: "npx next start -p 3210", url, reuseExistingServer: true },
});

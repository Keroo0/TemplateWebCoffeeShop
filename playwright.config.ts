import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:3217";
export default defineConfig({
  testDir: "tests",
  workers: 1,
  timeout: 60000,
  use: { baseURL, channel: "chrome", reducedMotion: "reduce" },
  webServer: {
    command: "node node_modules/next/dist/bin/next start -H 127.0.0.1 -p 3217",
    url: baseURL + "/id",
    reuseExistingServer: false,
  },
});

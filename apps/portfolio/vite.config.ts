import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// "static" prerenders every page to plain HTML (default).
// "node" builds a server that renders pages on request (run with `bun run start`).
const deployTarget = process.env.DEPLOY_TARGET ?? "static";
if (deployTarget !== "static" && deployTarget !== "node") {
  throw new Error(`DEPLOY_TARGET must be "static" or "node", got "${deployTarget}"`);
}

export default defineConfig({
  server: {
    port: 3000,
  },
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [
    tanstackStart({
      prerender: {
        enabled: deployTarget === "static",
        crawlLinks: true,
        failOnError: true,
      },
    }),
    viteReact(),
  ],
});

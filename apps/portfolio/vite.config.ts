import { existsSync } from "node:fs";
import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// "static" prerenders every page to plain HTML (default).
// "node" builds a server that renders pages on request (run with `bun run start`).
const deployTarget = process.env.DEPLOY_TARGET ?? "static";
if (deployTarget !== "static" && deployTarget !== "node") {
  throw new Error(`DEPLOY_TARGET must be "static" or "node", got "${deployTarget}"`);
}

// Content lives in `content/` at the repo root. Without it, the sample content in `examples/content/` is used.
// Set CONTENT_DIR (relative to the repo root) to pick another folder.
const repoRoot = path.resolve(import.meta.dirname, "../..");
const contentDir = path.resolve(
  repoRoot,
  process.env.CONTENT_DIR ?? (existsSync(path.join(repoRoot, "content")) ? "content" : "examples/content")
);

export default defineConfig({
  server: {
    port: 3000,
  },
  publicDir: path.join(contentDir, "public"),
  resolve: {
    tsconfigPaths: true,
    alias: {
      "@content": contentDir,
    },
  },
  plugins: [
    tailwindcss(),
    tanstackStart({
      prerender: {
        enabled: deployTarget === "static",
        crawlLinks: true,
        failOnError: true,
        filter: ({ path }) => path !== "/styleguide",
      },
    }),
    viteReact(),
  ],
});

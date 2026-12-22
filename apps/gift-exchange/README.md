# Pakkeleg

A virtual version of the Danish Christmas gift game. Enter the names of everyone at the table, put gifts on it and drag
them around as they change hands.

Everything runs in the browser. There is no server, and the game is saved in `localStorage`, so a refresh doesn't lose it.

## Run it

```sh
bun install
bun run dev          # http://localhost:3001
bun run build        # static site in dist/
bun run build:site   # builds straight into the portfolio's public/pakkeleg/
```

## Host it

`dist/` is plain static files with relative URLs, so it works on its own subdomain and on a path. For a path, keep the
trailing slash (`/pakkeleg/`).

- **On a path of an existing site:** copy the contents of `dist/` to e.g. `public/pakkeleg/`. In Next.js, link to
  `/pakkeleg/index.html`, since Next doesn't serve `index.html` for folders in `public/`.
- **Dokploy:** build type Dockerfile, with `apps/gift-exchange` as the build context. The container listens on port 80.

## Moving it into the monorepo

The app follows the conventions on `feat/new-site-look`, so the folder can stay at `apps/gift-exchange`.

1. Delete this folder's `bun.lock` and run `bun install` from the repo root.
2. Let `tsconfig.json` extend `../../tsconfig.base.json` and keep only `types`, `paths` and `include`.
3. Optional: move `src/components/ui/*` to `packages/ui` and import from `@portfolio/ui/components/ui/*`. They are the
   same shadcn components (Base UI, `base-nova`).
4. Add `"!**/*.svg"` to `files.includes` in `biome.json`. Biome asks for a `<title>` in every SVG, and these are original
   files shown through `<img>`.
5. Update the Dockerfile to build from the repo root, since the lockfile now lives there.

## Assets

- Gifts and figures: [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) by Microsoft (MIT)
- Fonts: Caprasimo and Figtree (SIL OFL 1.1), self-hosted through Fontsource

`src/assets/emotes/` holds our own emotes, cut out of screenshots. They are **not** covered by the free licences above, and
some of them show real people. Leave the folder out of anything that is shared as a template.

Players can also use their own image, from a link or a file. Links are saved as links and loaded from the other site, and
files are shrunk and kept in the browser. Neither becomes part of this app.

The licence texts are in `public/licenses.txt` and ship with the site.

# Blocky World

[![CI](https://github.com/yatintaluja/blocky-world/actions/workflows/ci.yml/badge.svg)](https://github.com/yatintaluja/blocky-world/actions/workflows/ci.yml)

A block-building game in the Minecraft style, made for young children. Creative and
Survival modes, five worlds, an inventory with crafting, selectable characters, and
copy/paste save codes.

The page in `build/` is built from `src/` in this repo with Vite, and the build is
committed so the page runs from a clone with no install. See
[How it is built](#how-it-is-built).

## Why it was built

To give a child the block-building game they ask for, in a browser tab, with none of the
things a parent has to watch: no chat, no servers, no strangers, no ads, no accounts, no
payments.

Five worlds (Meadow, Snow, Desert, Island, and a Town with neighbours) so there is
somewhere new to start without a server or a download.

Survival mode has no enemies and no combat. The only thing that can hurt you is a long
fall, which is softened on purpose.

## Run it locally

From source:

```bash
npm ci
npm run dev        # http://localhost:5174
```

The shipped page, with no install at all:

```bash
cd build && python3 -m http.server 8000
```

Open <http://localhost:8000>. Any static file server works, for example
`npx serve build -l 8000`. Serve it over http rather than opening the file from disk, so
it behaves as it does on the live page: relative asset paths, and anything that later
fetches data will need http.

To rebuild `build/` from `src/`:

```bash
npm run build
```

## What is in this repo

| Path | What it is |
| --- | --- |
| `build/` | The compiled page, committed: `index.html`, `blocks.js`, `blocks.css` |
| `src/engine.ts` | The engine: world generation, meshing, physics, movement, inventory, crafting, save codes |
| `src/App.tsx` | The UI layer: menus, world picker, character picker, settings, save codes |
| `src/main.tsx` | Mounts the app |
| `src/host/` | The file router and its styles |
| `src/style.css` | Styles |
| `vite.config.ts` | Build config: output in `build/`, fixed asset names `blocks.js` and `blocks.css` |
| `tests/smoke.test.mjs` | Browser smoke test of the shipped page |

## How it is built

Vite builds `src/` into `build/` with fixed asset names, `blocks.js` and `blocks.css`,
and clears the directory first, so `npm run build` regenerates the whole of `build/`.
The committed build is byte-identical to the output of a fresh build from the committed
source, and CI fails if the two ever differ.

`build/` is minified output, not editable source. Change `src/` and rebuild.

## Using the engine on its own

`src/engine.ts` has no imports outside this repo. It exports `startGame(canvas, hooks)`
plus the data the UI needs: `WORLD_TYPES`, `CHARACTERS`, `RECIPES`, `TOOLS`,
`HOTBAR_META`, `blockName`, `isOre`. World generation, meshing and movement are all in
that one file, so a small custom UI over `startGame` is a practical way to get a
buildable version.

## Type checking

```bash
npm ci
npm run typecheck
```

`npm run typecheck` runs `tsc --noEmit` over the source and passes clean.

## Tests

```bash
npm ci
npx playwright install chromium   # once: downloads the test browser
npm test
```

`npm test` serves `build/` and drives the shipped page in a real browser: the start
screen lists the five worlds and the five characters, Creative mode starts and the
canvas renders a WebGL frame, and clicking a hotbar slot moves the selection. It tests
the artifact this repo actually ships.

`.github/workflows/ci.yml` runs on every push and pull request to `main`: it installs
from the lockfile, type checks, rebuilds the page, fails if the committed `build/`
differs from that fresh build, then runs the smoke test.

## Features

Creative mode (fly, unlimited blocks) and Survival mode (mine a block to collect it, then
build from your bag); five worlds; block breaking and placing; hotbar and bag inventory;
crafting recipes; four ore types (coal, iron, gold, diamond); five characters; a day and
night cycle; tilt or drag to look around; auto-jump; and copy/paste save codes.

## Known issues

- No multiplayer. It was asked for and is not feasible on a static page without a server.
- Save codes are the only way to carry a world between devices; there is no account and
  no server-side save.

## Licence

MIT, see [LICENSE](LICENSE).

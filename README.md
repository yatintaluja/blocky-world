# Blocky World

[![CI](https://github.com/yatintaluja/blocky-world/actions/workflows/ci.yml/badge.svg)](https://github.com/yatintaluja/blocky-world/actions/workflows/ci.yml)

A block-building game in the Minecraft style, made for young children. Creative and
Survival modes, five worlds, an inventory with crafting, selectable characters, and
copy/paste save codes.

The playable page is included in this repo as a compiled build. The source of the UI
layer is not. Read [What is not in this repo](#what-is-not-in-this-repo) first.

## Why it was built

To give a child the block-building game they ask for, in a browser tab, with none of the
things a parent has to watch: no chat, no servers, no strangers, no ads, no accounts, no
payments.

Five worlds (Meadow, Snow, Desert, Island, and a Town with neighbours) so there is
somewhere new to start without a server or a download.

Survival mode has no enemies and no combat. The only thing that can hurt you is a long
fall, which is softened on purpose.

## Run it locally

No install and no build step. The compiled page is in `build/`.

```bash
git clone <repo-url> blocky-world
cd blocky-world/build
python3 -m http.server 8000
```

Open <http://localhost:8000>. Any static file server works, for example
`npx serve build -l 8000`. The page also opens straight from disk in Chrome, but serve
it over http so it behaves exactly as it does on the live page: the bundle uses a hash
router and relative asset paths, and anything that later fetches data will need http.

## What is in this repo

| Path | What it is |
| --- | --- |
| `build/` | The compiled page. This is what runs. |
| `src/engine.ts` | The engine: world generation, meshing, physics, movement, inventory, crafting, save codes |
| `src/App.tsx` | The UI layer: menus, world picker, character picker, settings, save codes |
| `src/style.css` | Styles |

## What is not in this repo

`src/` is reference source, not a buildable project:

1. **The UI component library is not included.** `src/App.tsx` was written against a
   private component library. In this archive those imports are replaced with
   `declare const CloseButton: any, ...` stubs, so the file type-checks and reads as
   written, but the stubs do not exist at runtime and the page throws on first render.
2. **The page mount file is omitted.**
3. **`build/` is compiled output**, minified, not editable source.

## Using the engine on its own

`src/engine.ts` has no imports outside this repo. It exports `startGame(canvas, hooks)`
plus the data the UI needs: `WORLD_TYPES`, `CHARACTERS`, `RECIPES`, `TOOLS`,
`HOTBAR_META`, `blockName`, `isOre`. World generation, meshing and movement are all in
that one file, so a small custom UI over `startGame` is a practical way to get a
buildable version.

## Type checking

```bash
npm install
npm run typecheck
```

`npm install` brings TypeScript and the React types; there is no bundler and the app
cannot be built. `npm run typecheck` passes clean on the whole of `src/`, `App.tsx`
included, because the stubbed components are typed `any`.

## Tests

```bash
npm install
npx playwright install chromium   # once: downloads the test browser
npm test
```

`npm test` serves `build/` and drives the shipped page in a real browser: the start
screen lists the five worlds and the five characters, Creative mode starts and the
canvas renders a WebGL frame, and clicking a hotbar slot moves the selection. It tests
the artifact this repo actually ships, so a broken build fails the run even though
`src/` cannot be built here.

`.github/workflows/ci.yml` runs the type check and the smoke test on every push and
pull request to `main`.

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

# Blocky World

A Minecraft-style block-building game for kids. Creative and Survival modes, five worlds (Meadow, Snow, Desert, Island, Town with neighbours), inventory, characters, and copy/paste save codes.

The playable build runs on a private hosted page (owner-only, sign-in required).

## What is in here

| Path | What it is |
| --- | --- |
| `src/engine.ts` | World generation, meshing, physics, movement, inventory and crafting |
| `src/App.tsx` | Menus, world picker, character picker, settings, save codes |
| `src/style.css` | Styles |

## Running it

This is the source of the hosted page, not a standalone build. The UI layer imports a private component library that is not part of this archive, and the page mount file is omitted. `src/engine.ts` is plain TypeScript and can be read or reused on its own.

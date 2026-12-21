# Zelda ALttP: What I just got?

A small web app that shows, live, what you just picked up during a run of
**The Legend of Zelda: A Link to the Past** (especially
[ALttP Randomizer](https://alttpr.com/) ROMs). It reads the game's memory
through [SNI](https://github.com/alttpo/sni) and flags every change: a new item,
a dungeon key, a crystal, a heart piece...

> [!NOTE]
> The project is a **work in progress**. Connecting, reading memory and
> detecting changes all work, but the interface still shows raw data. The
> "items obtained" list (with timestamps) is not finished yet.

**Live version:** <https://zehir.github.io/alttp-what-I-just-got/>

---

## Contents

- [How it works](#how-it-works)
- [Requirements](#requirements)
- [Usage](#usage)
- [Development](#development)
- [Architecture](#architecture)
- [Memory tree](#memory-tree)
- [Deployment](#deployment)
- [Roadmap](#roadmap)
- [Credits](#credits)
- [License](#license)

## How it works

```
┌──────────────┐  USB / emu   ┌───────┐  WebSocket (usb2snes)   ┌───────────────┐
│ SNES / FXPak │ ───────────► │  SNI  │ ◄─────────────────────► │  This web app │
│ or emulator  │              │       │   ws://localhost:23074  │  (browser)    │
└──────────────┘              └───────┘                         └───────────────┘
```

1. SNI talks to the console (FXPak Pro / SD2SNES) or to an emulator
   (RetroArch, Snes9x-rr, BizHawk...) and serves the **usb2snes** protocol over
   WebSocket on port `23074`.
2. The app connects, attaches to the first device it finds, then reads the
   save area in WRAM (`$7EF340` to `$7EF4FF`, 448 bytes) once a second, in a
   single request.
3. A **memory tree** describes what each byte means: an item, a counter, a
   bitfield... The raw buffer is decoded into a readable object.
4. Each new reading is compared with the previous one, and the list of changes
   (path, old value, new value) is recorded.

## Requirements

- [SNI](https://github.com/alttpo/sni/releases) running on the same machine as
  the browser.
- A console with an FXPak Pro, or an emulator that SNI supports.
- An ALttP ROM, ideally a randomizer seed. Several addresses (item tracking,
  stat counters) only exist in the randomizer's extended SRAM.

## Usage

1. Start SNI and check that it can see your console or emulator.
2. Open the [live version](https://zehir.github.io/alttp-what-I-just-got/), or
   your local instance.
3. The app connects on its own. If it doesn't, start the game and then click
   **Refresh Devices**.
4. Play: changes show up as they happen.

> [!TIP]
> If the connection fails, check that nothing else is already using port
> `23074` and that your browser allows connections to `localhost` from an HTTPS
> page (Chrome and Firefox allow it by default).

## Development

The project uses **Vue 3**, **TypeScript** and
[**Vite+**](https://github.com/voidzero-dev/vite-plus) (`vp`), which brings dev server, build, lint
and format together in one tool.

### Prerequisites

- Node.js 24+
- pnpm 11+ (installed automatically through `devEngines` if needed)

A **devcontainer** is also provided (`.devcontainer/`) to work in VS Code or
Codespaces without installing anything locally.

### Commands

```sh
pnpm install       # install dependencies
pnpm dev           # dev server at http://localhost:8080
pnpm build         # type-check (tsc + @vue/content-mapper) + production build
pnpm type-check    # type-check only, .vue files included
pnpm preview       # serve the build locally
pnpm lint          # lint (oxlint, type-aware; .vue types not checked yet)
pnpm fmt           # format the code
pnpm check         # format + lint
```

The dev server listens on `0.0.0.0:8080`, so it can be reached from another
machine on the network (handy for watching the list on a second screen).

## Architecture

```
src/
├── App.vue                  # UI: connection, display of data and changes
├── main.ts                  # Vue entry point
├── lib/
│   ├── usb2snes-client.ts   # usb2snes WebSocket client as a Vue composable
│   └── alttp-memory-tree.ts # ALttP memory map (addresses + decoding)
└── assets/                  # global styles
```

### `useUSB2SNES(addr, options)`

A Vue composable around the usb2snes protocol (adapted from
[node-usb2snes-client](https://github.com/djrideout/node-usb2snes-client)).

| Returns | Description |
| --- | --- |
| `status` | `CLOSED`, `CONNECTING`, `OPEN`, `ATTACHED` or `ERROR` |
| `errorMessage` | Last error message |
| `open()` / `close()` | Open or close the WebSocket |
| `send(opcode, operands?, flags?, space?)` | Queue a command and wait for its response |
| `sendImmediate(...)` | Send a command without waiting for a response (`Attach`...) |
| `read(address, length)` | Read WRAM (the `$7Exxxx` address is translated to SNI's `$F5xxxx`) |
| `createWatcher(cb, address, length, interval)` | Poll an area regularly (at most 60 Hz) |
| `useMemory(address, length, options)` | Reactive `ref<DataView>` refreshed automatically |
| `useMemoryTree(tree)` | Decodes an area with a memory tree; returns `memory`, `data`, `changed` |

Commands go through a FIFO queue: usb2snes answers in order, with one command
in flight at a time. Watchers stop when the Vue scope is destroyed.

## Memory tree

`src/lib/alttp-memory-tree.ts` describes the save area as a tree of
**branches** (groups) and **leaves** (values):

```ts
{
    name: "Sword",
    offset: SwordEquipment - EquipmentWRAM, // offset from the start of the tree
    length: 1,                              // 1, 2 or 4 bytes (little-endian)
    parse: { 0x01: "Fighter", 0x02: "Master", 0x03: "Tempered", 0x04: "Golden" },
}
```

`parse` decides how the raw value is decoded:

| `parse` | Result |
| --- | --- |
| *(omitted)* or `"boolean"` | `value !== 0`, or the bit given by `bitfield` |
| `"integer"` | The raw number |
| `{ [value]: label }` | Lookup in a table |
| `(value) => ...` | Any custom function |

A leaf can also carry `metadata` (crystal number and color, pendant...) for
later display.

The `ALTTP` tree currently covers:

- **Player**: bonks, deaths, rupees spent, damage taken, play time, chests
  opened, mirror uses, screen transitions...
- **Consumables**: rupees, bombs, arrows, health, magic, keys.
- **Equipment**: every item (bow, boomerangs, rods, medallions, bottles and
  their contents, sword, shield, mail...).
- **Dungeons**: map, compass, big key, small keys and locations checked for
  each dungeon.
- **Dungeon prizes**: the 3 pendants and 7 crystals.

To track a new value, add a leaf to the right branch. Detecting and showing its
changes needs no other code.

## Deployment

Every push to `main` builds the project and deploys it to **GitHub Pages**
(`.github/workflows/deploy.yml`). The app is served under
`/alttp-what-I-just-got/` (see `base` in `vite.config.ts`) and can be installed
as a **PWA**.

## Roadmap

- [x] usb2snes / SNI client
- [x] Decoded reading of ALttP memory
- [x] Change detection between two readings
- [ ] Timestamped list of obtained items ("2 minutes ago: Hookshot")
- [ ] Item icons
- [ ] Filters (hide consumables, counters...)
- [ ] Device selection when several are connected
- [ ] OBS-friendly display (transparent background, overlay mode)

## Credits

- [SNI](https://github.com/alttpo/sni) by the alttpo team
- [node-usb2snes-client](https://github.com/djrideout/node-usb2snes-client), the
  base of the WebSocket client
- The [z3randomizer](https://github.com/KatDevsGames/z3randomizer) project and the ALttP Randomizer community
  for documenting the SRAM

## License

[MIT](./LICENSE) © Zehir

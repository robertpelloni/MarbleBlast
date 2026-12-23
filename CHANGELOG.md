## 2.6.29
- Fixed two live 404s: the Svelte Options and Level Editor back-home buttons referenced a `prev.png` that was never shipped; both now use the existing `prev_n.png` normal-state asset.
- Hardened `POST /api/error`: malformed reports now return a clean 400 instead of a 500 with a server stack trace; the real client shape still returns 200.
- Verified this pass: lint 0 errors, compile + bundle exit 0, live browser crawl (entry, home, select + search, editor, options 3 tabs, help, changelog, MBG side) with zero console/page errors and zero failed network requests; API matrix green with clean server stderr.

## 2.6.28
- Fixed world-record replay crash: unknown `missionPath` no longer sends two responses (`ERR_HTTP_HEADERS_SENT`), which could wedge the connection; missing replays now return a single clean 400.
- Verified this pass: lint 0 errors, compile + bundle exit 0, live APIs all 200 on `/`, `/api/ping`, `/api/version_history`, `/api/directory_structure(_mbp)`, `/api/customs`, `/api/sheet`, `/api/scores`, `/api/submit`, `/api/error`, `/api/activity`, `/api/marbleland_scores`; replay guard 400 with empty server stderr.

## 2.6.27
- Hidden-replay keyboard guard: `menu.setupVaryingButton` keydown and the MBG finish screen now ignore hidden view-replay (`display === 'none'`), matching mouse/touch and the gamepad guard.
- Honest surfaces: unsupported drag-dropped files get an explicit popup (older-Torque parse limits named); latency header now states data-only ghost hook with no WebRTC/peer/overlay.
- Verified this pass: lint 0 errors, compile + bundle exit 0, live `[::1]:8080` `/`, `/api/ping`, `/api/version_history`, `/api/customs`, `/api/directory_structure` all 200, Edge route crawl clean, bundle contains new strings.

## 2.6.26
- Finish-screen gamepad parity: gamepad replay shortcut stays silent when view-replay is hidden on invalid replays (matches visible surface, MBG + MBP).
- Level Editor keyboard parity: Enter/Space from inner buttons, selects, inputs, or links no longer double-fires a raycast dispatch (backdrop/header keyboard dispatch preserved).
- Verified this pass: lint 0 errors, compile + bundle exit 0, live `[::1]:8080` `/`, `/api/ping`, `/api/version_history`, `/api/customs`, `/api/directory_structure` all 200 (`directory_structure` timeout resolved).

## 2.6.25
- Disabled buttons stay disabled for keyboard: `menu.setupVaryingButton` keydown now respects `pointerEvents === 'none'` like mouse/touch.
- Editor export/save honesty: `LevelEditor` export and save now report omitted non-TSStatic shape counts instead of silent success.
- Fixed `npm run compile`: fullscreen keydown handlers typed on `HTMLElement`, `home_mbp` online button cast.

## 2.6.24
- Fixed Controls tab crash: registered `use2`/`lookUp`/`lookDown` key mappings with defaults, backfill stale saves, render unmapped keys as "None".
- Restored 2.6.21–2.6.24 notes to the in-app version history so the home badge tracks releases again.

## 2.6.23
- Fixed server startup crash: `better-sqlite3` and `serve-static` default imports (rollup namespace objects are not constructible/callable).
- Editor is fully in-game UI now: native `prompt()`/`alert()` replaced with popup text input, explicit messages for empty/missing selections.
- Parity affordances: labeled home/back buttons, keyboard-accessible tabs and dialogs, jukebox toolbar semantics, ghost smoothing kept as data-only hook.

## 2.6.22
- Overhauled gamepad support to allow analog stick inputs to trigger digital actions (e.g. mapping right thumbstick up to jump).
- Initiated multiplayer latency analyzer core for ghost racing networking.
- Added drag and drop support for loading custom .mis files natively into the browser.
- Initialized base UI classes and overlay routing for the upcoming Level Editor.

# CHANGELOG

See `version_history.md` for historical changes.

## 2.6.19
- Added fully featured Gamepad Mapping UI to options (MBG & MBP). Users can now directly configure physical gamepad buttons to logical inputs visually.

## 2.6.18
- Refactored options mapping system for controller bindings using StorageManager dynamically.
- Included `PROJECT_STRUCTURE.md` for understanding dependencies.
- Upgraded comprehensive AI planning documentation.

## Unreleased
- Support native `Ogg/Vorbis` for uncompressed audio in older Torque files, preferring `.ogg` versions seamlessly when a `.wav` is requested.
- Initialized deep documentation: VISION, ROADMAP, TODO, AGENTS, etc.

## 2.6.21
- Synchronized upstream master branch into feature branch and vice-versa
- Resolved conflicts inside HANDOFF.md, package.json and audio.ts

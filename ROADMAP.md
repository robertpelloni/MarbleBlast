# ROADMAP

## Long Term Goals
- Complete feature parity with Marble Blast Gold, Platinum, and Ultra.
- Fully polished gamepad support with configurable axes and buttons mappings in the Options UI.
- Improve Mobile/Touch support.
- Improve Multiplayer/Online features if applicable.
- Full Custom Level Creator/Editor inside the browser (Initial UI overlay integration complete).
- Port or support more assets formats (Currently implemented drag-and-drop support for .mis parsing directly into the browser session).

## Current State
- The game implements almost 4000 levels (including customs).
- State-based deterministic replay system and online leaderboards work.
- Physics simulation runs at 120Hz with continuous collision detection.
- WebCodecs video renderer implemented.


## Completed State
- Gamepad mappings UI and StorageManager updates to support custom axes and buttons, including analog mapping to digital actions.
- Support native `Ogg/Vorbis` for uncompressed audio in older Torque files.
- Project architecture documentation has been properly generated (AGENTS, ROADMAP, IDEAS, MEMORY, CHANGELOG, etc.).

## Structural Refactor Plans
- [x] Transition the heavily imperative HTML overlay system (`src/ts/ui`) to a reactive framework like Svelte to eliminate the technical debt associated with raw DOM manipulation and manual state sync logic in the Options, Editor, HUD, Pause, Help, LevelSelect, and Finish screens.

## Parity-first UI ruling (2026-12-21, proposed)
- One UI by default: tabs/sections/ordering, not a Simple/Advanced split. No feature hidden to pass a surface.
- Every button explains itself (label + `title` + disabled reason). Silent no-ops are defects.
- Competitive baseline: MBG/MBP menu flow, level select with search/sort + best times + leaderboards, options with graphics/audio/controls/touch, HUD with timer/gems/blast, pause/finish with restart/replay.
- Ghost racing stays data-only until overlay lands: `level.ghostSmoothingFactor` refreshes from latency, no rendering or WebRTC yet (unverified).

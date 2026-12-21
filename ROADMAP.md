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
- 2026-12-21 file-local close-out (UNVERIFIED behavior, wiring VERIFIED present via file search; lint/compile/crawl blocked): `use2`/`lookUp`/`lookDown` consumed (`useQueued2`, camera pitch, alt-use power-up); level-select `Level Editor` button added with keyboard parity (label/title/aria/role/tabindex/Enter-Space); `menu.setupVaryingButton` keyboard parity for all image buttons + MBG view-replay parity (role/tabindex/Enter-Space, labels HTML-owned); options/help/HUD/finish audited present (Svelte OptionsUI live, HUD non-interactive, finish validation explicit); editor overlay Enter+Space parity + honest picking-unavailable copy (matches `editor.ts` popup); popup Okay/Yes/No now carry alt/title/aria-label with heading context; finish/name-entry HTML controls now carry alt/title/aria-label + input placeholder; level-select HTML controls labeled + MBG tabs keyboard-covered; pause/help/options HTML controls labeled (keyboard already via setupButton); HUD/jukebox/loading HTML controls labeled (touch behavior unchanged); home/changelog labeled + Online honest popup + switcher keyboard-covered; live OptionsUI inputs labeled + tabs/rebind Enter-Space; jukebox song rows keyboard-covered + transport aria-disabled + status live region; help canvases decorative-hidden (text describes); entry gate + fullscreen overlay keyboard-covered, entry copy says click-or-Enter, loading/entry announce via live regions, level previews named; disabled-button keyboard guard now respects `pointerEvents === 'none'` like mouse/touch; exporter + saver now surface TSStatic-only omissions via popup instead of silent download/save + console; `selectObject` stays console-only dead code for Robert's tools-panel call; orphaned Svelte bridges left for Robert's wire/remove call; ghost/WebRTC left as documented stubs (deterministic 40ms sim, data-only smoothing).

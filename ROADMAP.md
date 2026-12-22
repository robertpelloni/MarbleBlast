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
- Gap extraction 2026-12-21 loop continuation (file-read only): ghost/WebRTC, older Torque ports, Svelte orphan wire/remove, finish-screen playthrough, visual pixel check, and `/api/directory_structure` timeout remain the open Tier-1 items; no code edits this pass.
- Corroborated 2026-12-21 (behavior UNVERIFIED): WebRTC stub-only, no rendering-overlay ghost, finish MBP wiring present, 5 Svelte bridges orphaned vs 3 live; `:9222` generic Muse tab only, `:8080` 404 on IPv4.
- Tier mapping 2026-12-21 (file tools only, behavior UNVERIFIED): Tier-1 core — `useQueued2`/`ghostSmoothingFactor`/`Level Editor`/`PHYSICS_TICK_RATE 120` wiring VERIFIED present, server APIs present; open ghost overlay/WebRTC, Torque ports, finish playthrough, pixel check, `directory_structure` timeout. Tier-2 supporting — Options/Help/LevelEditor live, orphan wire/remove for Robert. Tier-3 long-horizon — modding hooks warm, no starvation. Edge `:9222` 200 no game/project tab; `:8080` unknown; shell legs queued.
- 2026-12-21 file-local close-out (UNVERIFIED behavior, wiring VERIFIED present via file search; lint/compile/crawl blocked): `use2`/`lookUp`/`lookDown` consumed (`useQueued2`, camera pitch, alt-use power-up); level-select `Level Editor` button added with keyboard parity (label/title/aria/role/tabindex/Enter-Space); `menu.setupVaryingButton` keyboard parity for all image buttons + MBG view-replay parity (role/tabindex/Enter-Space, labels HTML-owned); options/help/HUD/finish audited present (Svelte OptionsUI live, HUD non-interactive, finish validation explicit); editor overlay Enter+Space parity + honest picking-unavailable copy (matches `editor.ts` popup); popup Okay/Yes/No now carry alt/title/aria-label with heading context; finish/name-entry HTML controls now carry alt/title/aria-label + input placeholder; level-select HTML controls labeled + MBG tabs keyboard-covered; pause/help/options HTML controls labeled (keyboard already via setupButton); HUD/jukebox/loading HTML controls labeled (touch behavior unchanged); home/changelog labeled + Online honest popup + switcher keyboard-covered; live OptionsUI inputs labeled + tabs/rebind Enter-Space; jukebox song rows keyboard-covered + transport aria-disabled + status live region; help canvases decorative-hidden (text describes); entry gate + fullscreen overlay keyboard-covered, entry copy says click-or-Enter, loading/entry announce via live regions, level previews named; disabled-button keyboard guard now respects `pointerEvents === 'none'` like mouse/touch; exporter + saver now surface TSStatic-only omissions via popup instead of silent download/save + console; `selectObject` stays console-only dead code for Robert's tools-panel call; orphaned Svelte bridges left for Robert's wire/remove call; ghost/WebRTC left as documented stubs (deterministic 40ms sim, data-only smoothing).
|- 2026-12-21 full-inventory re-check (file + web_fetch only, behavior UNVERIFIED): Edge `:9222` 30-target inventory ends with generic `muse.ai/` tab only, no game/project thread, tabs untouched; `:8080/api/ping` 404; `package.json` 2.6.25 matches `VERSION.md`; WebRTC stub-only and editor raycast honesty re-confirmed via full file reads. No code edits; shell-gated git/build/crawl/commit queued with no further shell retries this session — needs Robert to restore shell/sandbox.
- 2026-12-21 editor `selectObject` honesty (UNVERIFIED behavior): `editor.ts selectObject` now shows an in-game selection popup instead of console-only silence; still no caller/tools panel (Robert's wire/remove call). Tier-1 wiring (`useQueued2`, `ghostSmoothingFactor`, Level Editor entry) preserved; lint/compile/crawl/commit stay shell-queued.
- 2026-12-22 continuation (verified: file reads + web_fetch; behavior unknown): Tier-1 wiring VERIFIED present — `useQueued2`, `ghostSmoothingFactor`, `PHYSICS_TICK_RATE=120`, Level Editor entry, `simulatePeerPing` stub, server `directory_structure(_mbp)` cases; 3 live Svelte importers vs orphans (reported). Open Tier-1 (reported/unknown): ghost overlay/WebRTC, Torque ports, finish playthrough, pixel check. Liveness VERIFIED: `:9222` 200 unrelated tabs only, `:8080` 404. Shell-gated lint/compile/bundle/commit queued.
- 2026-12-22 editor keyboard guard (UNVERIFIED behavior): `LevelEditor.svelte` container Enter/Space no longer double-fires raycast from inner controls (guarded by closest button/select/input/textarea/a/[role=button]); Tier-1 wiring preserved; lint/compile/crawl/commit stay shell-queued.
- 2026-12-22 finish gamepad guard (UNVERIFIED behavior): `finish_screen.ts` gamepad `use` honors hidden view-replay on invalid replays (MBG + MBP); Tier-1 wiring preserved; lint/compile/crawl/commit stay shell-queued.
- 2026-12-22 ship pass VERIFIED (v2.6.26): lint 0 errors, compile + bundle exit 0, live `[::1]:8080` `/`, `/api/ping`, `/api/version_history`, `/api/customs`, `/api/directory_structure` all 200; Tier-1 open items unchanged (ghost overlay/WebRTC, Torque ports, Svelte orphan wire/remove for Robert, finish playthrough, pixel check). Muse.ai sweep still blocked (generic tab only, no project thread, third-party gate).

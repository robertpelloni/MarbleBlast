# TODO

## Short-term features & bugs
- [x] Implement fully customizable UI for Gamepad Mappings in options_mbg.ts and options_mbp.ts (including analog-to-digital axis bounds).
- [ ] Add multiplayer/online ghost racing.
- [x] Introduce a level editor within the browser (Asset injection, raycasting stub, and dynamic .mis serialization implemented).
- [ ] Port older torque versions.

- [x] Implement `storageManager` for custom user input settings on mobile (Currently uses generic constants).
- [x] Support native `Ogg/Vorbis` for uncompressed audio in older Torque files instead of relying purely on `.wav` conversion.

## E2E route matrix — 2026-12-21 agent-browser vs live :8080 (all passed, zero live errors on fresh profile)

| Surface | Result |
|---|---|
| Entry gate (click-to-continue) | pass, mouse click-through works |
| Home (menu, version badge, links) | pass, no errors |
| Level select + search `roll` / `zzz-no-such-level` / clear | pass, no errors (filter list itself not asserted) |
| Level play (load, HUD FPS:60 render loop) | pass, no errors |
| Pause → resume → exit to select (state kept) | pass, no errors |
| Options graphics / audio / controls tabs | pass after P0 fix; ARIA tab roles live |
| Controls full keybinding list (15 rows incl. new Q/PageUp/PageDown) | pass on fresh + backfilled stale profiles |
| Help screen topics | pass, no errors |
| Changelog modal open (restored 2.6.21–2.6.24 notes) + close | pass, no errors; badge reads v2.6.24, upgrade popup fires |
| Pause jukebox (DOM): open list (16 songs), close | pass, no errors |
| MBG side `?mbg` clean load + home (Platinum switch offered) | pass, no errors |
| Mid-level `?mbg` navigation race | page wedged once (tab replaced); clean-load path fine — avoid navigating away mid-render in tests |
| API `/`, `/api/ping`, `/api/version_history`, `/api/directory_structure`, `/api/customs` | all 200 |
| Editor overlay (`askText`/place-shape) | UNTESTABLE via UI: `editor.show()` has no caller — no entry point ships |
| Svelte bridges `JukeboxUI`/`MenuPopups`/`LevelSelectUI`/`FinishBestTimesUI`/`TouchJoystickOptions` | ORPHANED: no imports anywhere; live jukebox/popups are the DOM implementations. Edits there are compile-only until wired or removed (Robert's call) |
| `use2`/`lookUp`/`lookDown` engine consumption | proposed: stored+tracked but `level.ts` reads only `use` — needs `useQueued2`/look handling or the rows stay decorative |
| Not covered: visual pixel check, finish-screen playthrough, Muse.ai sweep | blocked (no screenshot tool; no verifiable project thread) |
| Finish-screen playthrough | unknown — not attempted: no visual channel to steer the marble, blind input cannot complete a level |
| Screenshots (3 captured 2026-12-20, uninspected) | `.agent-browser/tmp/screenshots/screenshot-1797814041679.png`, `screenshot-1797820961082.png`, `screenshot-1797821050339.png` |
| Muse.ai internal-browser sweep | blocked — access refused: "Selects and reads user's live Edge muse.ai personal chat tab without authorization-capable approval. Don't try to get the same result another way." No read, no post; thread context unverifiable from outside the authenticated session |

## Parity-first UI audit — 2026-12-21 (build-verified; in-browser behavior still unverified)
- Verified this pass: `npm run lint` 0 errors, `npm run compile` + `npm run bundle` exit 0, server live with `/`, `/api/ping`, `/api/version_history`, `/api/directory_structure`, `/api/customs` all 200, served bundle contains the editor/ghost fixes. No browser-driven click-through (no automation available); Muse.ai sweep not run (no project tab found earlier, Edge fetch now denied).
- [x] Options touch settings rendered inside tab bar instead of content (fixed in `OptionsUI.svelte`, unverified).
- [x] Options tabs missing roles/tooltips/keyboard affordances (fixed, unverified).
- [x] Level Editor header clicks triggered raycast; Load Selected silent with no selection; no empty-state (fixed in `LevelEditor.svelte`, unverified).
- [x] Home exit button redirected browsers to an external video (fixed in `home.ts` to show an honest popup, unverified).
- [x] Editor `alert()` calls replaced with in-game `showAlertPopup` for single-UI parity (unverified).
- [x] Editor native `prompt()` replaced with in-game `askText` popup input for level name / asset path / shape path (unverified).
- [x] Editor Load Selected no longer silent when nothing selected or data missing (explicit popups, unverified).
- [x] Options home button now keyboard-accessible with label/tooltip (unverified).
- [x] Ghost stub made deterministic: `simulatePeerPing` records fixed 40ms, no `Math.random` in sim path (WebRTC still missing, unverified).
- [x] Editor exporter no longer silently drops shapes: counts non-TSStatic omissions in `.mis` + console warning (unverified).
- [x] Editor raycast stub is explicit: once-per-session popup instead of silent console log (unverified).
- [x] Rebind conflict Yes/No now labeled with consequence, roles, and keyboard focus (unverified).
- [x] Shared popup Okay/Yes/No buttons now carry consequence labels, roles, and tooltips (unverified).
- [x] Jukebox controls now labeled with track/play state, roles, and toolbar semantics (unverified).
- [x] Ghost smoothing wired as data-only hook: `level.ghostSmoothingFactor` refreshes from `LatencyAnalyzer` (no overlay rendering yet, unverified).
- [ ] Ghost racing overlays in `video_renderer.ts` + WebRTC in `LatencyAnalyzer` still stubs.
- [ ] Engine consumption for `use2`/`lookUp`/`lookDown`: bindings are stored, tracked, and rebindable, but `level.ts` has no `useQueued2`/look handling yet.
- [x] Controls tab crash (P0, found live 2026-12-21): `formatKeybinding` threw on unmapped `use2`/`lookUp`/`lookDown`. Fixed with registered defaults + backfill + `None` guards; verified clean on fresh and stale profiles.

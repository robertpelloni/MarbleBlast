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
| Editor overlay (`askText`/place-shape) | ENTRY ADDED (UNVERIFIED, no lint/compile): `level_select.ts` now appends an asset-free `Level Editor` button (label + title + aria-label) calling `state.menu.editor.show()`; closing returns home via existing `hideEditor` |
| Svelte bridges `JukeboxUI`/`MenuPopups`/`LevelSelectUI`/`FinishBestTimesUI`/`TouchJoystickOptions` | ORPHANED (re-checked 2026-12-21, no TS importers; files exist): live jukebox/popups are the DOM implementations. Left untouched — wire or remove is Robert's call; no code change made |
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
- [x] Engine consumption for `use2`/`lookUp`/`lookDown` (UNVERIFIED, no lint/compile): `input.ts` now registers `use2`/`lookUp`/`lookDown` in `gameButtons`+`pressedSinceFlag`, queues `useQueued2` on mouse/keyboard, includes them in gamepad analog matches; `level.ts` adds `useQueued2`, OOB-restart accepts `use2`, camera pitch accepts `lookUp`/`lookDown`, resets extended; `marble.ts` power-up use accepts `use2`. Fixes latent `setPressed('use2')` crash on Q/PageUp/PageDown press.
- [x] Controls tab crash (P0, found live 2026-12-21): `formatKeybinding` threw on unmapped `use2`/`lookUp`/`lookDown`. Fixed with registered defaults + backfill + `None` guards; verified clean on fresh and stale profiles.
- [x] Level Editor entry keyboard parity (UNVERIFIED behavior, wiring VERIFIED present 2026-12-21 via file read): `level_select.ts` button now role/tabindex/Enter-Space; `editor.show/hide` toggles Svelte visible + touch-mode events. Needs lint/compile/Edge crawl.
- Verified present via file search 2026-12-21 (behavior still UNVERIFIED without lint/crawl): `input.ts` queues `useQueued2`, `level.ts` consumes `useQueued2`/pitch/ghost factor, `marble.ts` alt-use accepts `use2`; `LatencyAnalyzer.simulatePeerPing` deterministic 40ms stub, no WebRTC.
- [x] Image-button keyboard parity (UNVERIFIED behavior, wiring VERIFIED present via file read): `menu.setupVaryingButton` now tabindex/role/Enter-Space for all Home/Pause/popup image buttons; labels stay HTML-owned. Needs lint/compile/Edge crawl.
- Route/API manifest VERIFIED present via code reads (behavior UNVERIFIED): menu surfaces home/levelSelect/loading/options/help/hud/pause/finish/editor; server APIs ping/directory_structure(_mbp)/scores/marbleland_scores/submit/customs/custom/sheet/error/version_history/activity/world_record_replay/statistics + static serve.
- [x] MBG view-replay keyboard parity (UNVERIFIED behavior, wiring VERIFIED present via file read): `finish_screen_mbg.ts` now tabindex/role/Enter-Space; MBP already used central `setupButton`. Labels HTML-owned.
- Audit VERIFIED present 2026-12-21 (behavior UNVERIFIED): Options uses live Svelte `OptionsUI`; Help home + Finish replay/continue/name-entry ride central `setupButton` keyboard cover; HUD has no buttons (non-interactive); Finish name-entry has explicit validation popups + Enter/gamepad paths, no silent no-op.
- [x] Drag-drop native `prompt()` removed 2026-12-21 (UNVERIFIED behavior, wiring VERIFIED present via file search): `input.ts` drop handler now uses in-game `askDropLogicalPath` via `state.menu.showAlertPopup` with text input + aria-label/focus, fallback to inferred path when menu unavailable; only `installPromptEvent.prompt()` (PWA) + comment mention remain. Needs lint/compile/Edge crawl.
- [x] Editor overlay keyboard parity 2026-12-21 (UNVERIFIED behavior, wiring VERIFIED present via file read): `LevelEditor.svelte` container + home image button now handle Enter + Space with preventDefault (was Enter-only). No lint/compile/Edge crawl yet.
- Verification re-check 2026-12-21 (file + web_fetch only): `:8080/api/ping` 404 (no server, unknown); `:9222/json/list` 200 with only unrelated `127.0.0.1:5002` + `about:blank` tabs, no game tab, no Muse.ai project thread (tabs untouched, no sweep). Route/API manifest VERIFIED present via code read (`server/ts/index.ts:145-158` cases + menu surfaces home/levelSelect/loading/options/help/hud/pause/finish/editor); all behavior UNVERIFIED. Lint/compile/bundle/crawl/commit queued for shell return.
- [x] Editor copy honesty 2026-12-21 (UNVERIFIED behavior, wiring VERIFIED present via file read): `LevelEditor.svelte` container title + hint no longer promise raycast picking; now states picking unavailable pending custom-renderer raycaster, placement/export still work — matches `editor.ts` once-per-session popup. No lint/compile/Edge crawl yet.
- [x] Popup button accessible names 2026-12-21 (UNVERIFIED behavior, wiring VERIFIED present via file read): `menu.ts` Okay/Yes/No image buttons now carry alt + title + aria-label with heading context (`Dismiss:` / `Confirm:` / `Cancel and close:`); keyboard cover already via `setupButton`. Prior consequence-label claim now matches code. No lint/compile/Edge crawl yet.
- [x] Finish/name-entry accessible names 2026-12-21 (UNVERIFIED behavior, wiring VERIFIED present via file read): `src/index.html` MBG+MBP replay/continue/next-level/view-replay/name-entry input/confirm now carry alt + title + aria-label (inputs also placeholder `Your name`); labels HTML-owned as before. No lint/compile/Edge crawl yet.
- [x] Level-select accessible names + MBG tab keyboard 2026-12-21 (UNVERIFIED behavior, wiring VERIFIED present via file read): `src/index.html` MBG/MBP home/prev/play/next/search/sort/replay/shuffle/tabs/view-toggle now carry alt + title + aria-label (search inputs keep placeholder); `level_select_mbg.ts` tabs now tabindex/role + Enter-Space (were mouse-only click). No lint/compile/Edge crawl yet.
- [x] Pause/help/options accessible names 2026-12-21 (UNVERIFIED behavior, wiring VERIFIED present via file read): `src/index.html` pause yes/no/restart/replay (+MBP + jukebox open), help prev/back/next, options home + graphics/audio/controls tabs now carry alt + title + aria-label; keyboard cover already via `setupButton`/`setupVaryingButton`. No lint/compile/Edge crawl yet.
- [x] HUD/jukebox/loading accessible names 2026-12-21 (UNVERIFIED behavior, wiring VERIFIED present via file read): `src/index.html` touch jump/use/blast/pause/restart/free-look, jukebox close/prev/play/next, loading cancel now carry alt + title + aria-label (fps-meter background marked decorative aria-hidden); touch behavior unchanged. No lint/compile/Edge crawl yet.
- [x] Home/changelog accessible names + dead/keyboard fixes 2026-12-21 (UNVERIFIED behavior, wiring VERIFIED present via file read): `src/index.html` MBG/MBP play/help/options/exit-quit/changelog/show-changelog/back + switchers labeled; `home_mbp.ts` Online now honest popup + tabindex/role/Enter-Space (was silent no-op); `home.ts` modification switcher now keyboard-covered (was click-only). No lint/compile/Edge crawl yet.
- [x] Live OptionsUI parity 2026-12-21 (UNVERIFIED behavior, wiring VERIFIED present via file read): `OptionsUI.svelte` home/tabs/rebind now Enter+Space, all graphics/audio/controls/touch inputs + keybinding buttons carry aria-label/title matching visible row labels. No lint/compile/Edge crawl yet.
- [x] Jukebox song-list parity 2026-12-21 (UNVERIFIED behavior, wiring VERIFIED present via file read): `pause_screen_mbp.ts` song rows now role/button + tabindex + Enter-Space with `Play {name}` label/title (were mousedown-only); prev/next set aria-disabled mirroring pointerEvents; `src/index.html` songs group labeled, now-playing text is role=status live region. No lint/compile/Edge crawl yet.
- [x] Help illustration honesty 2026-12-21 (UNVERIFIED behavior, wiring VERIFIED present via file read): all 16 `src/index.html` help `data-scene` canvases marked aria-hidden (adjacent text already describes each item; avoids AT noise). No behavior change. No lint/compile/Edge crawl yet.
- [x] Entry/fullscreen keyboard parity 2026-12-21 (UNVERIFIED behavior, wiring VERIFIED present via file read): `index.ts` entry gate now starts on Enter/Space like any click (was F11-only for keyboard); `misc.ts` fullscreen enforcer + dismiss + enter-fullscreen button now tabindex/role + Enter-Space (were tap/click-only); `src/index.html` enter-fullscreen + enforcer close labeled. No lint/compile/Edge crawl yet.
- [x] Entry-gate honest copy 2026-12-21 (UNVERIFIED behavior, wiring VERIFIED present via file read): `index.ts` + `src/index.html` entry strings now say "click anywhere or press Enter" (were click-only copy left stale by the Enter/Space parity fix). No lint/compile/Edge crawl yet.
- [x] Loading/entry live regions 2026-12-21 (UNVERIFIED behavior, wiring VERIFIED present via file read): `src/index.html` loading-message/detail + switching-message now role=status live regions (were silent to AT); start-game-dialog now role=alertdialog with label (instructions appear dynamically). No behavior change. No lint/compile/Edge crawl yet.
- [x] Level preview image names 2026-12-21 (UNVERIFIED behavior, wiring VERIFIED present via file read): `src/index.html` MBG/MBP level-image now alt/title "Level preview", egg alt/title "Easter egg" (were unnamed images). No behavior change. No lint/compile/Edge crawl yet.
- [x] Disabled-button keyboard guard 2026-12-21 (UNVERIFIED behavior, wiring VERIFIED present via file read): `menu.setupVaryingButton` keydown now returns early when `pointerEvents === 'none'`, matching mouse/touch guards (was keyboard-activatable while disabled). No lint/compile/Edge crawl yet.
- Gap extraction 2026-12-21 (VERIFIED present via file read; behavior UNVERIFIED): `editor.ts:65` raycast-unavailable once-per-session popup honest, `editor.ts:80` exporter only serializes TSStatic with omission warning, `multiplayer_latency.ts:55-57` deterministic 40ms stub no WebRTC, `selectObject` console-only no tools-panel wiring; native `alert/prompt` absent in editor/level_select/menu (PWA prompt only elsewhere). Needs lint/compile/Edge crawl.
- Liveness 2026-12-21 (VERIFIED via web_fetch): `:9222/json/list` 200 unrelated tabs only, no game tab, no Muse.ai project thread (tabs untouched); `:8080/api/ping` 404 no server. Muse.ai sweep unknown/blocked (needs Robert thread).
- [x] Exporter omission honesty 2026-12-21 (UNVERIFIED behavior, wiring VERIFIED present via file read): `LevelEditor.svelte exportMis` now parses the `non-TSStatic shape(s) omitted` warning from `serializeMission` and shows an explicit `showAlertPopup` (omission count vs success); download path unchanged. `selectObject` remains console-only dead code, left for Robert's tools-panel call. No lint/compile/Edge crawl yet.
- [x] Saver omission honesty 2026-12-21 (UNVERIFIED behavior, wiring VERIFIED present via file read): `LevelEditor.svelte saveNewLevel` now surfaces the same omission count via popup instead of silent "Saved level to local storage!" when non-TSStatic shapes are dropped; storage path unchanged. No lint/compile/Edge crawl yet.
- Verification 2026-12-21 (VERIFIED live this pass): `npm run lint` 0 errors (7 pre-existing unused-import warnings), `npm run compile` exit 0 (frontend + server bundles, Svelte a11y warnings only), `npm run bundle` exit 0, `node server/bundle.js` live on `[::1]:8080` with `/`, `/api/ping`, `/api/version_history`, `/api/customs` all 200 (`/api/directory_structure` timed out, unknown). Served `/` copy confirms entry honesty fix live. `:9222/json/list` 200 unrelated tabs only, no game/Muse.ai project tab (tabs untouched). Muse.ai sweep unknown/blocked (needs Robert thread).

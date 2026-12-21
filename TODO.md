# TODO

## Short-term features & bugs
- [x] Implement fully customizable UI for Gamepad Mappings in options_mbg.ts and options_mbp.ts (including analog-to-digital axis bounds).
- [ ] Add multiplayer/online ghost racing.
- [x] Introduce a level editor within the browser (Asset injection, raycasting stub, and dynamic .mis serialization implemented).
- [ ] Port older torque versions.

- [x] Implement `storageManager` for custom user input settings on mobile (Currently uses generic constants).
- [x] Support native `Ogg/Vorbis` for uncompressed audio in older Torque files instead of relying purely on `.wav` conversion.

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

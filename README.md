# KOASTA iDevice

A compact Safari-first legacy iOS compatibility workspace hosted as a static site on Cloudflare Pages.

## Current milestone — engine foundation (Stage 1)

- Replaced the Phoenix installation planner layout with a compact, single-column Safari-first interface inspired by the interaction pattern of Carbon.
- Added a prominent Run control and a manual target profile for legacy devices where Safari does not expose reliable hardware details.
- Accepts the selected device and firmware profile independently of Safari's hardware-identification limits.
- Shows browser detection and jailbreak-engine connection status as separate fields.
- Adds non-invasive JavaScript runtime feature checks (typed arrays, ArrayBuffer/DataView, WebGL, WebAssembly, and Web Audio).
- Kept the page compatible with older Safari DOM APIs.
- Removed Phoenix-specific installation messaging from the primary workflow.
- Added `engine.js`, a small ES5-compatible module designed for legacy Safari.
- Added a stable engine API for environment detection, target-profile validation, and initialization.
- Wired the Run control to initialize the engine and render its state and runtime capabilities.
- The foundation reports separate states for exploit, bootstrap, and untether modules; all remain unintegrated.
- Initialization is diagnostic only. It does not execute a jailbreak, install Cydia, or modify iOS.

## Research scope

Carbon is documented as a WebKit-based jailbreak for 32-bit iOS devices on iOS 8.0–9.3.6. The intended device research target is iPad 2 Wi-Fi (iPad2,1 / A1395 / Apple A5) on iOS 9.3.5.

Reference:
- Carbon: https://carbon.sep.lol/
- Usage guide: https://ios.cfw.guide/using-carbon/

## Next engineering stages

1. Research and validate a documented exploit path for the exact A5 / iOS 9.3.5 target.
2. Design a separately testable exploit adapter only after the underlying vulnerability and browser constraints are verified.
3. Investigate bootstrap and untether compatibility as independent modules.

Do not treat a recognized target profile as proof of exploit compatibility. The current engine version is `0.1.0-foundation`.

## Important implementation boundary

This repository does not contain Carbon's exploit implementation or a verified replacement. Recreating a website's appearance does not recreate its WebKit exploit chain. The Run button initializes the engine foundation and reports that no exploit module is integrated. Do not describe this milestone as a working jailbreak.

## Cloudflare Pages

- Production branch: `main`
- Framework preset: **None**
- Build command: blank
- Build output directory: `.` (repository root)
- Root directory: `/` or blank

Cloudflare Pages should publish `index.html`, `app.js`, and `styles.css` directly from the repository root.

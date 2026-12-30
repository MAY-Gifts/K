# KOASTA iDevice

A compact Safari-first legacy iOS compatibility workspace hosted as a static site on Cloudflare Pages.

## Current milestone — Carbon-inspired interface refresh

- Replaced the Phoenix installation planner layout with a compact, single-column Safari-first interface inspired by the interaction pattern of Carbon.
- Added a prominent Run control and a manual target profile for legacy devices where Safari does not expose reliable hardware details.
- Accepts the selected device and firmware profile independently of Safari's hardware-identification limits.
- Shows browser detection and jailbreak-engine connection status as separate fields.
- Adds non-invasive JavaScript runtime feature checks (typed arrays, ArrayBuffer/DataView, WebGL, WebAssembly, and Web Audio).
- Kept the page compatible with older Safari DOM APIs.
- Removed Phoenix-specific installation messaging from the primary workflow.
- The Run control accepts the user-selected target profile and runs non-invasive browser feature checks. It does not execute a jailbreak; engine connection status is displayed separately. It does not execute a jailbreak, install Cydia, or modify iOS.

## Research scope

Carbon is documented as a WebKit-based jailbreak for 32-bit iOS devices on iOS 8.0–9.3.6. The intended device research target is iPad 2 Wi-Fi (iPad2,1 / A1395 / Apple A5) on iOS 9.3.5.

Reference:
- Carbon: https://carbon.sep.lol/
- Usage guide: https://ios.cfw.guide/using-carbon/

## Important implementation boundary

This repository does not contain Carbon's exploit implementation or a verified replacement. Recreating a website's appearance does not recreate its WebKit exploit chain. The Run button is deliberately honest and reports that no jailbreak engine is connected. Do not describe this milestone as a working jailbreak.

## Cloudflare Pages

- Production branch: `main`
- Framework preset: **None**
- Build command: blank
- Build output directory: `.` (repository root)
- Root directory: `/` or blank

Cloudflare Pages should publish `index.html`, `app.js`, and `styles.css` directly from the repository root.

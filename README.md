# KOASTA iDevice

A compact Safari-first legacy iOS compatibility workspace hosted as a static site on Cloudflare Pages.

## Current milestone — exploit-chain research (Stage 3)

- Replaced the Phoenix installation planner layout with a compact, single-column Safari-first interface inspired by the interaction pattern of Carbon.
- Added a prominent Run control and a manual target profile for legacy devices where Safari does not expose reliable hardware details.
- Accepts the selected device and firmware profile independently of Safari's hardware-identification limits.
- Shows browser detection and jailbreak-engine connection status as separate fields.
- Adds non-invasive JavaScript runtime feature checks (typed arrays, ArrayBuffer/DataView, WebGL, WebAssembly, and Web Audio).
- Kept the page compatible with older Safari DOM APIs.
- Removed Phoenix-specific installation messaging from the primary workflow.
- Added `compatibility.js`, an evidence-backed target manifest for the iPad 2 Wi-Fi profile and selected iOS versions.
- Added `engine.js`, a small ES5-compatible module designed for legacy Safari.
- Added a stable engine API for environment detection, target-profile assessment, and initialization.
- Displays the documented Carbon support range separately from actual exploit verification.
- Wired the Run control to initialize the engine and render its state and runtime capabilities.
- The foundation reports separate states for exploit, bootstrap, and untether modules; all remain unintegrated.
- Initialization is diagnostic only. It does not execute a jailbreak, install Cydia, or modify iOS.

## Stage 2 and Stage 3 research findings

- Carbon is documented for 32-bit iOS devices running iOS 8.0–9.3.6, with a Safari-based workflow.
- iPad 2 is explicitly listed in a separate compatibility report; the intended local target remains iPad2,1 / A1395 / Apple A5 / iOS 9.3.5.
- Carbon's website source is reported as not open-source in the reviewed material. The repository does not contain Carbon's exploit implementation.
- Apple's iOS 9.3.5 bulletin documents fixes for CVE-2016-4655, CVE-2016-4656 and CVE-2016-4657; do not assume these patched vulnerabilities are Carbon's iOS 9.3.5 chain.
- The iocaste repository describes a separate untethered re-jailbreak for 32-bit iOS 9.3.5/9.3.6; it is a post-jailbreak component, not evidence of the initial Safari entry path.
- Therefore, a profile match is research evidence only, not proof that an exploit is available or will work.

## Stage 3 engineering changes

- Added `research.js` with a four-part pathway assessment: browser-side entry, kernel privilege escalation, bootstrap, and untether.
- The UI now renders each stage with an explicit evidence state and limitation.
- `engine.js` consumes the assessment and reports `0.3.0-research`.
- This is an evidence and architecture milestone, not exploit code. No exploit payloads are loaded or executed.

## Research scope

Carbon is documented as a WebKit-based jailbreak for 32-bit iOS devices on iOS 8.0–9.3.6. The intended device research target is iPad 2 Wi-Fi (iPad2,1 / A1395 / Apple A5) on iOS 9.3.5.

Reference:
- Carbon: https://carbon.sep.lol/
- Usage guide: https://ios.cfw.guide/using-carbon/

## Next engineering stages

1. Obtain reliable public documentation or source for Carbon's exact A5 / iOS 9.3.5 chain.
2. Validate the relevant browser and privilege boundaries before designing any independent adapter.
3. Investigate bootstrap and untether compatibility as independent modules.

Do not treat a recognized target profile as proof of exploit compatibility. The current engine version is `0.3.0-research`.

## Important implementation boundary

This repository does not contain Carbon's exploit implementation or a verified replacement. Recreating a website's appearance does not recreate its WebKit exploit chain. The Run button initializes the engine foundation and reports that no exploit module is integrated. Do not describe this milestone as a working jailbreak.

## Cloudflare Pages

- Production branch: `main`
- Framework preset: **None**
- Build command: blank
- Build output directory: `.` (repository root)
- Root directory: `/` or blank

Cloudflare Pages should publish `index.html`, `app.js`, and `styles.css` directly from the repository root.

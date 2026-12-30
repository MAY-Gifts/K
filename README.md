# KOASTA iDevice Web

A browser-first legacy iOS device information and maintenance workspace, hosted as a static site on Cloudflare Pages.

## Current milestone — V1.4

- Local Safari/browser environment detection.
- Reads the browser user-agent for the iPad family and an iOS version where available.
- Shows browser family and screen dimensions.
- Uses legacy DOM methods for compatibility with older Safari versions.
- Keeps exact hardware identifier confirmation manual: Safari does not expose a reliable `iPad2,1` identifier to ordinary web pages.
- Hardware profile panel for the manually confirmed iPad 2 Wi-Fi (iPad2,1 / A1395 / A5 / ARMv7) target.
- Phoenix V6 readiness assessment for the documented 32-bit iOS 9.3.5–9.3.6 support range.
- Separates compatibility from signing, installation and actual jailbreak execution.
- No exploit, jailbreak payload, signing service, or device modification is included.

## Initial research target

- Device: iPad 2 Wi-Fi
- Hardware identifier: iPad2,1 (must be confirmed outside the browser)
- Firmware: iOS 9.3.5; iOS 9.3.6 is listed as a nearby research version, not a promise of support.

## Cloudflare Pages deployment

This repository serves the site directly from its root. The starter ZIP archive is not required for deployment.

1. Connect `MAY-Gifts/K` to Cloudflare Pages.
2. Production branch: `main`.
3. Framework preset: **None**.
4. Build command: leave blank.
5. Build output directory: `.` (repository root).
6. Deploy the latest commit from `main`.

Cloudflare Pages should publish the root-level `index.html`, `app.js`, and `styles.css` files. Do not set the output directory to `public`, `dist`, or `build`.

## Technical boundary

Cloudflare hosts the interface; it does not provide an iOS exploit. A compatible, reviewed on-device execution method is required before a jailbreak operation can be offered. The current site performs browser-side environment identification only. Do not describe the compatibility check as proof that a jailbreak will work.


## V1.3 safety and status

The hardware profile is user-confirmed, not read directly from Safari. The Phoenix readiness assessment is informational and does not install, sign, launch, or execute Phoenix. Phoenix is a semi-untethered jailbreak; users should back up their device and verify the current official project instructions before any installation. The dashboard does not bypass Apple ID verification, certificate trust, Activation Lock, or code signing.


## V1.4 installation planner

- Compares the documented computer-assisted sideload path, an already-signed OTA distribution path, and a Safari-only unsigned path.
- Explains that an OTA manifest does not sign an IPA and that the app must already carry a valid signature and provisioning profile.
- Displays the SHA-256 value published by the official Phoenix project for Phoenix6.ipa: `d7e5e84e4081b6e138d2f3ed5bb68ff944164e7483a9962c32b08b37e57fa161`.
- Does not host, modify, sign, install, or execute Phoenix. It does not request Apple ID credentials or recommend unverified certificates.

The official Phoenix instructions currently document using a computer and Cydia Impactor to install the IPA. The no-computer OTA route is conditional on a valid signed distribution already existing; no currently trusted active Phoenix OTA certificate is verified by this project.

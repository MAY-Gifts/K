# KOASTA iDevice Web

A browser-first legacy iOS device information and maintenance workspace, hosted as a static site on Cloudflare Pages.

## Current milestone — V1.2

- Local Safari/browser environment detection.
- Reads the browser user-agent for the iPad family and an iOS version where available.
- Shows browser family and screen dimensions.
- Uses legacy DOM methods for compatibility with older Safari versions.
- Keeps exact hardware identifier confirmation manual: Safari does not expose a reliable `iPad2,1` identifier to ordinary web pages.
- Compatibility messaging is informational only. No exploit, jailbreak payload, or device modification is included.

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

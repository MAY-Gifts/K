# KOASTA iDevice Web

A browser-first legacy iOS device information and maintenance workspace, hosted as a static site on Cloudflare Pages.

## Current milestone — V1.1

- Local Safari/browser environment detection.
- Reads the browser user-agent for the iPad family and an iOS version where available.
- Shows browser family and screen dimensions.
- Keeps exact hardware identifier confirmation manual: Safari does not expose a reliable `iPad2,1` identifier to ordinary web pages.
- Compatibility messaging is informational only. No exploit, jailbreak payload, or device modification is included.

## Initial research target

- Device: iPad 2 Wi-Fi
- Hardware identifier: iPad2,1 (must be confirmed outside the browser)
- Firmware: iOS 9.3.5; iOS 9.3.6 is listed as a nearby research version, not a promise of support.

## Cloudflare Pages deployment

This repository serves the site from its root:

1. Connect `MAY-Gifts/K` to Cloudflare Pages.
2. Framework preset: **None**.
3. Build command: leave blank.
4. Build output directory: `.` (repository root).
5. Production branch: `main`.

## Technical boundary

Cloudflare hosts the interface; it does not provide an iOS exploit. A compatible, reviewed on-device execution method is required before a jailbreak operation can be offered. The current site performs browser-side environment identification only. Do not describe the compatibility check as proof that a jailbreak will work.

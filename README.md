# KOASTA iDevice Web

Cloudflare Pages starter for a browser-first legacy iOS device compatibility and jailbreak workflow.

## Current scope
- Target: iPad2,1 (iPad 2 Wi-Fi), iOS 9.3.5
- Static frontend only; no exploit payload or jailbreak engine is included.
- The compatibility checker is informational and does not claim to detect or jailbreak a device automatically.

## Deploy to Cloudflare Pages
1. Push this folder to a GitHub repository, e.g. `MAY-Gifts/koasta-idevice-web`.
2. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository and production branch (`main`).
4. Framework preset: **None**.
5. Build command: leave blank.
6. Build output directory: `public`.
7. Deploy.

No Workers, D1 database, secrets, or external device service are required for this first UI milestone.

## Important technical boundary
A website cannot jailbreak an iPad merely by being hosted on Cloudflare. A compatible vulnerability and a target-device execution path are required. The current build is a safe frontend shell and compatibility guide. Do not add exploit code until its provenance, device scope, and safety have been reviewed.

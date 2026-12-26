# AUTO CLICKER PRO

A responsive installable PWA with an in-page auto-tap demonstration and an iPhone Switch Control guide.

## Important limitation

This project **does not and cannot tap other iPhone apps, games, or system UI**. iOS does not grant ordinary websites/PWAs the ability to inject taps outside their own page. The workspace demonstrates repeated tap positions only within this webpage. For accessibility features outside the website, consult Apple's built-in Switch Control documentation and configure it manually on the device.

## Features
- Arabic / English interface
- Responsive mobile-first layout
- Add and remove multiple tap targets
- Adjustable interval (minimum 50 ms)
- Finite or continuous run mode
- Start, stop, and reset controls
- Light / dark theme toggle
- PWA install support and offline cache

## Run locally
Use a local web server (not `file://`):
```bash
python -m http.server 8000
```
Then open `http://localhost:8000`.

## Deploy to GitHub Pages
1. Create a new GitHub repository.
2. Upload the contents of this folder (not the ZIP file itself).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then Save.
6. Open the published HTTPS URL in Safari on iPhone.
7. In Safari, tap **Share → Add to Home Screen**.

## Install on iPhone
The site must be served over HTTPS. Open it in Safari, use Share → Add to Home Screen, then launch it from the Home Screen.

## Project structure
- `index.html` — app interface
- `styles.css` — responsive styling
- `app.js` — workspace and controls
- `manifest.webmanifest` — PWA metadata
- `sw.js` — offline service worker
- `assets/icon.svg` — app icon

## Privacy
No account, analytics, backend, or external API is required. The app does not transmit user data. Google Fonts are loaded from a third-party CDN when online; system fallback fonts are used if unavailable.

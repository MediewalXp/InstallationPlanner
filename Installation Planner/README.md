# McDonald Filtration Install Planner

A small installable web app (PWA). No build step: these files are the whole app.

## Put it online with GitHub Pages
1. Create a GitHub account (if needed) and a new repository, e.g. `install-planner`. Public is simplest; Pages on private repos needs a paid plan.
2. Upload everything in this folder to the repository root: `index.html`, `manifest.webmanifest`, `sw.js`, `.nojekyll`, and the `icons` folder. (On the repo page: Add file > Upload files.)
3. Go to Settings > Pages. Under "Build and deployment" choose "Deploy from a branch", pick the `main` branch and the `/ (root)` folder, then Save.
4. After a minute or two the site is live at `https://YOUR-USERNAME.github.io/install-planner/`.
5. Optional: add a custom domain in the same Pages settings (for example `planner.yourcompany.com`).

## Install it on a phone
- iPhone: open the link in Safari > Share > Add to Home Screen.
- Android: open the link in Chrome > Install app (or the "Install app" button on the page).
- Computer: Chrome or Edge shows an install icon in the address bar.

Open it once with a signal so it can save itself for offline use.

## Updating
- Edit `index.html` and upload it again (or commit the change). People get the new version automatically the next time they open the app with a connection.
- Change `VERSION` in `sw.js` (for example to `1.0.1`) when you also want already-open apps to show an "Update ready. Tap to refresh" button.

## Saved jobs
- Jobs and the current drawing are saved automatically on the device (in the browser's storage). They are not shared between devices.
- Use Jobs > Export all to download a backup file, and Jobs > Import to load it on another device.
- Clearing browser data, or removing the app on some phones, can erase saved jobs. Export a backup now and then.

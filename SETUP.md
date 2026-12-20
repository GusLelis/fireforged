# Fire Forged v3.1.0 · Setup

## Upload to GitHub
1. Back up first: **Settings → Encrypted backup** (you already have one from 20 Dec).
2. Open the repository on GitHub → **Add file → Upload files**.
3. Drag in **everything in this folder** (the files and the `fonts` and `ocr` folders). Replace the files that already exist.
4. Commit. Pages updates in a minute or two.
5. Optional clean-up: delete `fonts/BarlowCondensed-Light.ttf` and `fonts/BarlowCondensed-Medium.ttf` (no longer used).

## On the iPhone
1. Open the app from the home-screen icon, wait a few seconds, close it fully, open it again. The second open runs v3.1.0 (version shown at the bottom of the menu).
2. Your PIN, data and backups carry over: the storage key is unchanged.
3. The first open downloads the text reader for the scale import (about 9 MB), once. After that everything works offline.
4. **New name and icon:** iOS keeps the old ones until you re-add the app. Back up, remove the icon, open the address in Safari, Share → Add to Home Screen, then restore the backup if needed.
5. **Settings → Health:** set sex and age band (needed for the Body category).
6. **Photos:** the first time you take one, iOS asks for camera access: allow it. Photos are taken inside the app and never reach the Photos library or iCloud.
7. **Photo backup** is separate from the data backup (Photos → Photo backup), with its own passphrase. Make one after each photo session.

## What ships inside the app
- Fonts: Big Shoulders Display, Inter (SIL Open Font License), in `fonts/`.
- Text reader: Tesseract.js 7 + core 7 (Apache 2.0) and the Portuguese language file, in `ocr/`.
- Meal seed: `meal-seed.js` (version 1). Move library: `moves.js`.
- Nothing loads from any other server.

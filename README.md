# Quant Desk

A GMAT Focus Quant course and study desk for a small study group: 25 lessons (Units 0 to 4), 750 original
questions, practice and review, book-question logs, study-time tracking and group charts.

- `docs/` is the live site (GitHub Pages: Settings > Pages > Deploy from a branch > `main` / `docs`).
- Shared progress is stored in Firebase Firestore. `docs/config.js` holds the Firebase web config (public by design);
  `firestore.rules` holds the database rules (paste them in the Firebase console > Firestore > Rules).
- People sign in with Firebase Authentication accounts `<id>@quant-desk.app`, created by the admin. Sign-ups are off.
- Build: `npm install`, then `node build.mjs`; copy `dist/web/` to `docs/`.

Lesson videos are YouTube and Khan Academy videos picked for each lesson; the site embeds or links them and copies nothing.
Book questions are referenced by book and number only.

# 70 Days

A simple 70-day walk to Easter for the whole congregation of [Narrative Church](https://www.narrative.church): January 18 to Easter Sunday, March 28, 2027. Pray daily. Fast from one thing.

There is no build step. Edit a file, commit, and GitHub Pages updates the site.

- `index.html`: home, with the picture and "Why 70 days?"
- `today.html`: the day's prayers, Scripture, catechism and check-offs. `today.html#day-24` opens any day.
- `weeks.html`, `fast.html`, `progress.html`: all 70 days, the fast, and progress with sign-in
- `families.html`, `families.js`: For Families, with Read, Pray, Sing for each Monday, Wednesday and Friday, plus Easter Sunday. Stories follow *The Jesus Storybook Bible*; list titles only, never its text or pictures. To add a song video, put its YouTube id in that week's `video` in `families.js`. It has its own bright colors, activities and a star trail saved on each device
- `days.js`: the week titles and all 70 days (Scripture, catechism title, words to learn, the rest of the text), plus the evening Psalms
- `site.css`: colors and styles for every page
- `site.js`: dates, the day's readings and the picture

When you change any `.js` file or `site.css`, raise the number after `?v=` in all six pages (for example `?v=2` to `?v=3`). That makes phones load the new version right away instead of a saved copy.

The menu and footer are repeated in all six pages, so change them in each one.

- `share.png`: the picture shown in link previews
- `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` (Android), `manifest.json`: the home screen icon
- `track.js`: check-offs, progress, and sign-in
- `firebase-config.js`: the Firebase settings (project `simple-8a276`). Set it to `null` to turn sign-in off.
- `firestore.rules`: paste into Firebase console, Firestore Database, Rules

## Sign-in (Firebase)

Sign-in is optional. Signed out, progress stays on the device. Signed in, each person has one record, `users/{uid}`, that only they can read or change through the site.

1. Authentication, Sign-in method: enable Email/Password.
2. Authentication, Settings, Authorized domains: add `narrativechurch.github.io`.
3. Firestore Database: create a database (production mode, a US location), then publish `firestore.rules`.

To test before January 18, add `?today=24` to any page address to act as if it is Day 24 until you close the tab. Check-offs made this way are really saved.

## Address

Hosted at https://narrativechurch.github.io/70Simple/, with www.narrative.church/70simple forwarding to it. If the hosted address changes, update `og:url`, `og:image` and `twitter:image` near the top of each page.

## Credits

Small Catechism text and prayers are excerpted, with small corrections, from [Luther's Small Catechism, The Great Sending Edition](https://www.thegreatsending.org/catechism) by Gospelers, shared under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Scripture quotations marked ESV, and those within the catechism text, are from the ESV Bible, © 2001 by Crossway.

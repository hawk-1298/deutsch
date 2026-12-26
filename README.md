# Zehn Minuten Deutsch

A daily ten-minute trainer for business German. Plain HTML, CSS and JavaScript, no build step.

- Installable on a phone or computer, works without internet after the first visit
- Progress is stored in the browser of the device. With a login it is also kept in a Supabase project, so that it is the same on every device
- The key in `platform.js` is the public one. Database rules let each login read only its own progress

To put it online: Settings, Pages, Deploy from a branch, `main`, `/ (root)`.

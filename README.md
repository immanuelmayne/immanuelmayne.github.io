# Moving pages

Small pages for the old addresses at `immanuelmayne.github.io`. They send visitors to a site's new
address and bring their saved progress along. No game code or private code belongs here.

| Old address | New address |
|---|---|
| `/ImmaniVerse/` | `immaniverse-app.web.app` |
| `/city-builder/` | `citybuilder-app.web.app` (shows once Pages is off on the city-builder repo) |
| `/super-city/`, `/ImmaniCraft/`, `/playtopia/` | The same game inside ImmaniVerse |
| `/super-seller/` | `super-seller-app.web.app` (has its own files in that folder) |
| `/supercenter/` | `supercenter-app.web.app` (has its own files in that folder) |

- `move/carry-keys.js`: which saves may move. Must match `carry-keys.js` in the ImmaniVerse repo.
- `move/move.js`: reads the saves and hands them to `arrive.html` at the new address. It never changes or deletes them.
- `sw.js` files: replace the old offline copies, so returning visitors see the moving page.

# Handoff: start here

Last changed 24 Dec 2026, 17.35 (Paris).

**State:** the new site is whole on the branch `redesign` and has 30 tests in Chrome (16 for the lock, 13 for the site, all passed on 24 Dec 2026, 17.30). A design review (12 findings) and a break test (15 faults) are done and mended. The live site (`main`) is untouched. After that: new priority cards (shore, butterfly and eagle, coins), shore and lake in mist, coins in the snow, one sentence that walks across the screen (`line.*`), the map became a flight over the Earth at night, the CV went back to the old layout, a robot hand for AI, colour logos, a contact part without a form. Nobody works on any file right now.

**Next**
0. **The family photo is in**, behind three words of the first text of "Outside the role" (`hidden()` in `profile.js`, `"hide"` on that item, file in `content/files/`). The family has said yes (Joonatan, 24 Dec 2026, 17.37). To take it out: remove `hide` and the file, then lock.
1. Joonatan tries the private preview on his own iPhone: is the water smooth, does everything fit, is the map smooth?
2. Mend what the real phone shows. **Look at every phone change in WebKit too** (`tests/webkit.py`, how to is in the file).
3. Joni reads it and decides the open questions in `DECISIONS.md`. New among them: the last line of the AI section (that he uses Claude himself, chores included; the words come from Joonatan), and Olkiluoto as the place for 2025.
4. Go live: merge `redesign` into `main` when Joonatan says so. The new code starts to work, the old code and old links stop. Send Joni the new code or a share link. Then sign in once, to see that the mail arrives.
5. Real photos (list below).

**Known and left as it is**
- For a few minutes at dusk no text colour reaches full contrast on the first screen (about 3:1).
- Text at double size on a laptop: the intro runs into the role line on the first screen.
- Joni's portrait is small because the only file is small.
- What the lock does not protect: see the end of this file.

| Part | Files | State |
|---|---|---|
| Base look, front page, start | `src/shell.html`, `base.css`, `profile.*`, `main.js` | done, looked at in Chrome at 320, 390, 1440 |
| Living day | `day.js` | done, looked at at 10 moments in winter and summer |
| Sea and lights | `sea.js` | done. Not tested: speed on a real phone |
| Vault, lock, build, checks | `tools/vault.mjs`, `tools/check.mjs`, `vault.js`, `lock.*`, `build.mjs`, `tests/` | done |
| Earth and the flight | `map.*`, `tools/render/earth.py` | done, looked at in 6 sizes. Not tested: speed on a real phone |
| The phone | `phone.css`, `phone.js` | done, looked at in Chrome at 402, 375 and 320, with normal and 1.3 times larger text |
| Walking sentence, the drop beside its text | `line.*`, `drop.js` | done, looked at at 390, 820 and 1440 |
| Priority cards | `card()`, `flight()`, `coins()` in `profile.js`, `tools/render/lake.py`, `coins.py` | done, looked at at 390 and 1440 |
| AI, the hand | `ai.*`, `src/hand/`, `tools/render/hand_film.py`, `sharpen.py` (`hand.py` is the old render) | done, looked at at 390 and 1440. Not tested: speed on a real phone |
| CV | `cv.*` | the old layout, prints on 3 pages |

**Not tested anywhere yet: Safari, a real phone, a screen reader, a real mail.**

## How to work

```
npm run build      # src + v → index.html, a/ (needs no code). Always before a push
npm run check      # nothing private in the commit, build is fresh
npm test           # 29 tests (Python Playwright, Chrome)
npm run unlock     # v/ → content/, needs the code in .pass or SITE_PASS
npm run lock       # content/ → v/ after editing texts or photos
npm run preview    # out/preview.html, everything open. Private, never commit
```

**The access code is not in this repo.** Joonatan has it. Put it in `.pass`. If it is lost: put the plain texts back into `content/` (from a machine that has them, or by copying from an open page) and run `node tools/vault.mjs new`.

## Photos we would like

Real ones, originals and not screenshots. The file goes into `content/files/` as webp (longest side 2400), its name without ending into `outside.photo` and a short `outside.photoAlt` in `content/site.json`, then `npm run lock` and `npm run build`. It then stands wide above "Outside the role".

1. Joni's portrait in full size. The one we have is only 271 by 319 pixels, so it is shown small.
2. The catamaran under sail, wide, with a clear horizon.
3. The shore at Suvisaaristo in any season, with a clear horizon.
4. Joni at work or speaking, not posed.

Free alternatives, seen only as pages, free under the Unsplash licence (check the page before use). An agent in the cloud workspace could not download them: Joonatan saves one and attaches it.
- Rocks and trees in mist, Helsinki: https://unsplash.com/photos/misty-landscape-with-rocks-and-trees-by-water-VH41qQIf3e4
- A lone sailing boat in fog: https://unsplash.com/photos/a-lone-sailboat-on-a-dark-foggy-body-of-water-MKdx9TPuqkA

## What the lock protects, and what not

Texts, photos and the PDF are AES-GCM files. Without the code nobody can read them from the site or from the new files here. But:

- The old plain CV, photos and old code are in this repo's public history, and on `main` until the merge. Only a private repo or a rewritten history changes that.
- One code for everybody: one person cannot be shut out. `node tools/vault.mjs new` makes a new code for all.
- Anyone may download `v/` and guess. Always use a code made by `new`, never one that somebody thought up.
- `docs/` is public and served on the site. Write nothing private here.

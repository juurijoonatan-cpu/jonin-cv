# Handoff: start here

Last changed 24 Dec 2026, 13.10 (Paris).

**State:** the whole new site runs on the branch `redesign` and passes its checks in Chrome. The live site (`main`) is untouched. Two reviewers are going through it; their findings are fixed next.

**Next**
1. Fix what the design jury and the breaker found (see `LOG.md`).
2. Joonatan looks at it on his own phone. A private preview was given to him.
3. Joni decides the open questions in `DECISIONS.md`.
4. Go live: merge `redesign` into `main` when Joonatan says so, send Joni the new code. Old links and the old code stop working.
5. Real photos from Joonatan or Joni (list below).

| Part | Files | State |
|---|---|---|
| Base look, front page, start | `src/shell.html`, `base.css`, `profile.*`, `main.js` | done, looked at in Chrome at 320, 390, 1440 |
| Living day | `day.js` | done, looked at at 10 moments in winter and summer |
| Sea and lights | `sea.js` | done. Not tested: speed on a real phone |
| Vault, lock, build, checks | `tools/vault.mjs`, `tools/check.mjs`, `vault.js`, `lock.*`, `build.mjs`, `tests/` | done, 16 tests pass |
| Map | `map.*`, `land.js`, `tools/land.mjs` | done, 13 sizes checked |
| CV | `cv.*` | done, prints on 3 pages |

**Nobody has seen it on a real iPhone or in Safari yet.**

## How to work

```
npm run build      # src + v → index.html, a/ (needs no code). Always before a push
npm run check      # nothing private in the commit, build is fresh
npm test           # lock tests (Python Playwright, Chrome)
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

# Decisions

| Date | Decision | Why |
|---|---|---|
| 24 Dec 2026 | Body texts stay word for word. Small labels, captions and helper lines go | Joonatan: the texts are checked and liked, the undertexts are not needed |
| 24 Dec 2026 | One idea carries the design: **one horizon**. See `PLAN.md` | Joni sails, lives in the archipelago and works with energy. Sea and sun say both without a stock photo |
| 24 Dec 2026 | The whole site stays behind the code, as before | It was changed to that on purpose in May 2026. One switch if Joni wants the front page open |
| 24 Dec 2026 | The lock is real: content, photos and the PDF are AES-GCM files, opened in the browser | The old check compared the code in the page source, and everything lay open beside it |
| 24 Dec 2026 | The old access code and old share link are retired for good | They were readable in the public source and still are in the history |
| 24 Dec 2026 | A share link is `/#k=<code>`. The part after `#` never reaches a server or its logs | The old one used `?k=` |
| 24 Dec 2026 | The build writes `index.html`, `a/` and `v/` into the repo root and they are committed | Merge to `main` is the release on today's GitHub Pages, with no hosting change |
| 24 Dec 2026 | Stock photos (plant in a banknote, stairs, light bulb) are gone, drawn light instead | They were what dated the page most |
| 24 Dec 2026 | The running logo strip is gone. Each logo stands once, beside the job or school it belongs to | Movement without meaning |
| 24 Dec 2026 | "off the clock" stays, photo and handwriting | Joonatan likes it. The sailing text says the photo is at the top of the page, so it must stay there |
| 24 Dec 2026 | **The living day.** The first screen shows the real light in Suvisaaristo at this minute (sun worked out from the date, no request). Pull sideways and the sun goes through its day, the clock with it. It returns to now by itself | Joonatan: it must be special, not a presentation. It is Joni's own view, and it gives "off the clock" a second meaning |
| 24 Dec 2026 | One new small line: `Suvisaaristo` and the time | The wallpaper reference has it, and without it nobody would know that the light is real |

## Open, for Joni or Joonatan

- Should the front page be open to everyone, with only the CV locked?
- Make the repo private, and with it move hosting (GitHub Pages on a free plan needs a public repo)? The old plain CV stays in the public history until then.

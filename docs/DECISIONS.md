# Decisions

| Date | Decision | Why |
|---|---|---|
| 24 Dec 2026 | Body texts stay word for word. Small labels, captions and helper lines go | Joonatan: the texts are checked and liked, the undertexts are not needed |
| 24 Dec 2026 | One idea carries the design: **one horizon**. See `PLAN.md` | Joni sails, lives in the archipelago and works with energy. Sea and sun say both without a stock photo |
| 24 Dec 2026 | The whole site stays behind the code, as before | It was changed to that on purpose in May 2026. One switch if Joni wants the front page open |
| 24 Dec 2026 | The lock is real: content, photos and the PDF are AES-GCM files, opened in the browser | The old check compared the code in the page source, and everything lay open beside it |
| 24 Dec 2026 | **The old share link goes on working**, the old password does not | Joonatan, 22.06: it has to stay the same link. The cost: its key can be read in this repo's public history, so whoever looks there can open the site. Before, this row said both were retired |
| 24 Dec 2026 | The share link is `/?k=<key>`, its own key and not the password. `node tools/vault.mjs link` sets it, `new` carries it over | The link Joni has already sent looks like that. `/#k=<code>` works as well |
| 24 Dec 2026 | The build writes `index.html`, `a/` and `v/` into the repo root and they are committed | Merge to `main` is the release on today's GitHub Pages, with no hosting change |
| 24 Dec 2026 | Stock photos (plant in a banknote, stairs, light bulb) are gone, drawn light instead | They were what dated the page most |
| 24 Dec 2026 | The running logo strip is gone. Each logo stands once, beside the job or school it belongs to | Movement without meaning |
| 24 Dec 2026 | "off the clock" stays, photo and handwriting | Joonatan likes it. The sailing text says the photo is at the top of the page, so it must stay there |
| 24 Dec 2026 | **The living day.** The first screen shows the real light in Suvisaaristo at this minute (sun worked out from the date, no request). Pull sideways and the sun goes through its day, the clock with it. It returns to now by itself | Joonatan: it must be special, not a presentation. It is Joni's own view, and it gives "off the clock" a second meaning |
| 24 Dec 2026 | One new small line: `Suvisaaristo` and the time | The wallpaper reference has it, and without it nobody would know that the light is real |
| 24 Dec 2026 | Credit at the foot: `Made by his son, Joonatan`. No company name | Joonatan |
| 24 Dec 2026 | The page ends with a sunset that follows the reader's scroll | It opens with a sunrise. Design review |
| 24 Dec 2026 | The sun's path stays beside the sailing photo | Design review: the sun hid behind the photo |
| 24 Dec 2026 | **The three priorities have three pictures in one light**: cool mist, a dark foot, white words, one touch of ember. Green finance = a real photo of a misty Helsinki shore. Enterprise transformation = a butterfly whose shadow grows into an eagle. Capital planning = one stack of gold coins, gold lines, and coins that land on three projects (14.49; the gates before it are in git) | Joonatan, 13.54 to 14.36: a different background each, transformation as a butterfly after his picture, but not in different styles |
| 24 Dec 2026 | The cards move with CSS transforms on drawn pictures, no video | A photoreal film took about an hour to render for 5 seconds. This is sharp at any size, light, and changes in minutes. Tried and dropped: wooden cubes rolling from PLAN to MAKE (good, but another style) |
| 24 Dec 2026 | **The years abroad and the studies are one flight over the real Earth at night**, **playing by itself, with a row of years to jump** (16.21: steering it by the scroll was too long). Free data, baked into two pictures, no map service | Joonatan, 15.07: the map was too simple, dive through while scrolling, logos for every place studied |
| 24 Dec 2026 | **The CV is the old layout for now**, in the new code | Joonatan, 15.07: the new one was messy |
| 24 Dec 2026 | The credit is only "Family made", small | Joonatan, 15.07 |
| 24 Dec 2026 | **An AI section with a robot hand**, four short beats. The first three are taken from the CV; **the fourth, about people, is new and needs Joni's yes** | Joonatan, 15.39: flex the AI part, a robot hand, barriers and the future, super simple texts |
| 24 Dec 2026 | Logos in colour on paper (track record), white on the dark stages | Joonatan asked, 15.39 |
| 24 Dec 2026 | No message form: email, LinkedIn and the CV are enough | Joonatan, 15.39 |
| 24 Dec 2026 | The flight goes on to 2025, Olkiluoto, TVO, and the sun rises there | Joonatan, 15.39: 2020 said only Espoo |
| 24 Dec 2026 | The butterfly and the coin renders are to be replaced, the hand gets a sharper version. Joonatan makes the pictures, prompts in `IMAGES.md` | Joonatan, 16.21: the two do not match the theme; the hand fits but the quality is not high enough |
| 24 Dec 2026 | The two card pictures from Higgsfield are not used (watermark, cut-out eagle), only the idea; the hand film is | `IMAGES.md` |
| 24 Dec 2026 | A timeline ends today: the studies stand before the years on the map, never after 2025 | Joonatan, 16.59: it looks as if he studied now |
| 24 Dec 2026 | One big sentence walks sideways and lights up, as in the Pinterest pin | Joonatan, 16.59 |
| 24 Dec 2026 | The family photo hides behind words, it does not stand open on the page | Joonatan, 17.07 and 17.37 (the family agrees) |
| 24 Dec 2026 | Capital planning stands in snow, so that the three cards differ | Joonatan, 18.04 |
| 24 Dec 2026 | Look at every phone change with the text 1.3 times larger too; phone rules live in `phone.css` | Joonatan's own iPhone, 18.25 |

## Open, for Joni or Joonatan

- Should the front page be open to everyone, with only the CV locked?
- Make the repo private, and with it move hosting (GitHub Pages on a free plan needs a public repo)? The old plain CV stays in the public history until then.

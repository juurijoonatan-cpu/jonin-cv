# Plan

## The idea: one horizon

The page is one view over the sea, from morning mist to night. A single line, the horizon, and a single warm thing, the sun, run through it.

| Screen | Sea and sun |
|---|---|
| Lock | Mist. The sun is a blurred disc behind the glass. It sinks as the code is typed and rises when it opens |
| Hero | Clear pale morning. The horizon in Joni's sailing photo continues as the drawn horizon across the whole frame |
| Current role | Paper. Only words and one figure |
| Seven years abroad | The Earth at night. The scroll flies the camera from space to every place, the sun is the dot that travels, and it rises over Olkiluoto |
| Priorities | Three pictures in one light: a shore in mist, a butterfly with an eagle's shadow, a stack of coins that becomes three projects |
| Track record | Paper, logos in colour |
| AI | Dark. A robot hand holds the small sun and opens with the scroll |
| Outside the role | Paper |
| Get in touch | Night, the sun just under the horizon. Three large ways: email, LinkedIn, CV |

## Look

- Colours: mist `#e9eef0`, paper `#f5f6f5`, ink `#10181d`, slate `#5c6b73`, deep `#0e1b22`, ember `#ff7a1f`. Ember only for the sun and what it stands for.
- Type: Albert Sans (variable, own files). Large and light: 300 to 400 with tight tracking. Never capitals with wide tracking. Two text sizes besides the headings: 18 to 20 and 15 to 16.
- "off the clock" in Caveat, the only handwriting.
- Shapes: 28 to 40 px corners, the first frame has a cut-out corner that holds the CV button. The main button is a pill joined to a round arrow.
- Motion: slow and continuous, nothing bounces, nothing hides text until a script runs. `prefers-reduced-motion` gets still pictures.

## Structure

```
content/            plain text and originals, never committed
  site.json cv.json files/
v/                  the same, locked, committed (made by tools/vault.mjs)
src/shell.html      page skeleton
src/img/            pictures anybody may see (`JJ.img`); tools/render/ made earth, europe, shore, flight, wing, eagle and coins
src/css/*.css       base, lock, profile, map, cv
src/js/*.js         sea, vault, lock, map, profile, day, cv, main (plain scripts, one global JJ)
build.mjs           src + v → index.html, a/   (needs no code)
tests/              lock.py and site.py, Playwright in Chrome
```

## Contracts (global `JJ`, every file `(function(){ … })()`)

| Part | Gives |
|---|---|
| `sea.js` | `JJ.sea.mount(canvas)` → `{set(state, ms), resize(), pause(on)}`, state `{horizon 0..1 from top, sun: height -1..1 around the horizon, sunX 0..1, mist 0..1, night 0..1}`. |
| `vault.js` | `JJ.vault.open(code, remember)` → Promise `{site, cv, url(name)}`, rejects with `Error('code')` on a wrong code. `JJ.vault.saved()` → same or null. `JJ.vault.forget()`. `url(name)` → Promise of a blob URL |
| `lock.js` | `JJ.lock.show(el, {sea, onOpen(data)})` |
| `map.js` | `JJ.map(el, site.abroad)` |
| `line.js` | `JJ.line(el, text, {pics})`: the first sentence walks, the rest stands under it |
| `profile.js` | `JJ.track(el, fn(top, height, H, W))`: everything that follows the scroll; `JJ.grow(el)`: a dark stage grows to the whole screen |
| `ai.js` | `JJ.ai(el, site.ai)`, frames in `JJ.hand` |
| `profile.js` | `JJ.profile(el, data, {go})`; also `JJ.grow(el)`: a dark stage grows from a card to the whole screen |
| `cv.js` | `JJ.cv(el, data, {go})` |
| `day.js` | `JJ.day({hero, sea, horizon})` → `{open(ms), place(), pause(on)}`. Uses the sea's extra state `warm` 0..1, the light round sunrise and sunset |
| `main.js` | start, routes `#cv` and the share link, the page's sea |

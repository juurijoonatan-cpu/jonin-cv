# The last pictures

**Verdict, 24 Dec 2026, 16.50.** Joonatan sent what Higgsfield made of the prompts below.

- **Hand video: used.** Far better than our own render: real material, one even movement, camera still, black ground, no watermark. It is 1280x720, so the frames are sharpened (`tools/render/sharpen.py`), mirrored, and the yellow plasma ball is replaced with the site's own small sun.
- **Butterfly and coins: not used.** The mood is right, but the eagle lies in the water like a cut-out instead of being a reflection, coins float beside the stacks, and both carry the Higgsfield watermark (do not crop or paint it away; a clean download from a paid plan would be fine). Drawn by ourselves instead, on one misty lake (`tools/render/lake.py`, `tools/render/coins.py`), so that they can move: the reflection really turns into the eagle, the coins land and the first sun takes the tallest stack.

**All in place.** To make them again:

- Lake and butterfly wing: `python3 tools/render/lake.py` (4 s).
- Coins: `for k in after before sun coin; do python3 tools/render/coins.py $k 1 72; done` (about 5 minutes each on two cores), then `coins.py finish`. It prints where the coins stand: that is `LAND` in `src/js/profile.js`, and the coin's width in `.fall img`.
- Hand: `python3 tools/render/hand_film.py film.mp4 pick`, then `... grade`. The film itself (4 MB) is not in the repo; Joonatan has it (Higgsfield, 24 Dec 2026, 15.43).

## The prompts that were used

## 1. Enterprise transformation (3:4, 2K or more)

Photorealistic photograph, same place, mist, light and colour grade as the reference image. A single small butterfly hovers just above perfectly still dark water on a foggy Nordic morning. Its reflection in the water is not a butterfly but a large eagle with wings fully spread, soft and believable, like a real reflection. Pale grey-green fog above, no horizon line. The edge of the butterfly's wings catches one touch of warm orange sunrise light. Butterfly in the upper middle, eagle reflection below it, the lowest quarter dark and calm. Muted, quiet, cinematic, natural film grain, 85mm lens. No text, no people, no fantasy glow, no saturated colours.

## 2. Capital planning (3:4, 2K or more)

Photorealistic photograph, same place, mist, light and colour grade as the reference image. Three neat stacks of plain worn metal coins stand on smooth wet granite at the edge of still water, low, middle and tall, left to right. Foggy Nordic morning, pale grey-green mist behind, soft dark shapes of trees far away. Only the top of the tallest stack catches warm orange sunrise light. Coins have no readable marks. Low camera, shallow depth of field, stacks in the middle, the lowest quarter dark and calm. Muted, quiet, cinematic, natural film grain. No text, no people, no charts, no plants growing from the coins.

## 3. Robot hand

Stills first (1:1, 2K or more), one from each reference frame:

Keep exactly the same hand pose, camera angle, framing and black background as the reference image. Rebuild the robot hand as a premium, real, engineered product: satin white ceramic shells with thin precise panel gaps, dark graphite joints, fine machined metal pins, soft rubber fingertips and palm pads, subtle fine scratches and real reflections. The small glowing sun is the only warm light, soft cool rim light from behind. Photorealistic product photography, extremely sharp, no text, no logos, five fingers, correct anatomy.

Then image to video, first still as the start frame, second as the end frame (5 s, 1080p or more, no sound):

Locked camera, no zoom, no cut. The robot hand opens slowly and smoothly, one continuous movement, and the small glowing sun rises gently out of the palm. Background stays pure black. Nothing else moves.

The page cuts the film into frames that follow the scroll, so it must be one even movement with a still camera.

## The two photos in the walking sentence

`line-forest.webp` and `line-reef.webp`: chosen by Joonatan, 24 Dec 2026, 17.36, cropped from `ahmetyuksek-aerial-view-10600723.jpg` and `elon_xiong-aerial-2355948.jpg`. The file names look like Pixabay downloads (free to use there, no credit needed); the pages themselves were not opened from here.

# juuri.me: read this first

Joni Juuri's personal site and CV. This repo is the memory of the project: any person or agent must be able to continue from here without the earlier chat.

## Start of every session

1. `docs/HANDOFF.md`: where we are, what is next, who holds which file.
2. `docs/DECISIONS.md`: what is settled. Do not reopen without asking Joonatan.
3. Only when the task needs it: `docs/PLAN.md` (design, structure, contracts), `docs/REFERENCES.md` (the look), `docs/text-style.md` (words).

## During the work

After every finished step, not only at the end: update `docs/HANDOFF.md`, add new decisions to `docs/DECISIONS.md`, add a line on top of `docs/LOG.md`, commit and push together with the work. A session can run out of tokens without warning; what is not pushed is lost.

Write "done" only for what was run or looked at. Otherwise "written, not tested". Record what failed too.

## Rules

1. **This repo is public.** Never commit `content/`, `.pass`, the access code, a share link, or a plain copy of the CV. Content goes in only through `node tools/vault.mjs lock`. Run `npm run check` before every push.
2. **`main` is the live site.** Work on `redesign`. Merge only when Joonatan says so.
3. **The body texts are approved.** Do not rewrite them. Small labels, captions and helper lines are not wanted: when in doubt, take away. New words follow `docs/text-style.md`.
4. Facts, dates, titles and figures come from Joni. Never invent or round one.
5. Photos of Joni are real photos only. Do not generate, alter or composite him.
6. No framework, no bundler, no runtime CDN, no trackers. Node 18 or newer builds it.
7. Phone first: 375 to 430 px, no sideways scroll at 320 px, then 1440 px. No text under 15 px on a phone.
8. Joonatan writes a casual mix of Finnish and English. Short answers. Docs and code in English.

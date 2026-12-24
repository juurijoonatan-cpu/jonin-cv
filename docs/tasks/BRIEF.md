# Brief for every agent working on a part

1. Read `AGENTS.md`, `docs/PLAN.md` (idea, look, contracts) and `docs/REFERENCES.md`.
2. Edit only the files you own. Others work beside you in the same folder. No git, no publishing. A wish for another file goes into your report.
3. Parts you depend on may not exist yet: build against the contract with a small test page in `/tmp/<part>/`, then try the real thing when it appears.
4. Quality bar: a CFO sends this link to a board, and a designer asks who made it. Look at your own pictures with the Read tool, judge them hard, go another round. When in doubt, take away.
5. Smooth on an iPhone 12: animate only transform and opacity, or one canvas. Nothing runs off screen, in a hidden tab or with reduced motion.
6. Plain JavaScript, `(function(){ var JJ = window.JJ = window.JJ || {}; … })()`. No inline scripts, no `eval`, no `style=""` built from content strings, content goes in as text and never as HTML. A strict content security policy will be on (`style-src 'self' 'unsafe-inline'`).
7. The machine has 2 slow cores and no GPU, shared by all. Small, few renders; stop what you start. Python Playwright, `executable_path="/usr/bin/google-chrome"`, args `["--use-angle=swiftshader","--enable-webgl","--ignore-gpu-blocklist","--enable-unsafe-swiftshader"]`. Check 390×844, 320×568 and 1440×900.
8. No personal content in any file that is committed (`content/` is ignored by git). Tests use invented people.
9. Report at the end, short: what works and how you checked it, what was not tested, weak spots, changes from the contract, best pictures.

# Context for editing this site

Replaced the multi-page site on 25 Nov 2026. The old site and the dropped assignments are kept
outside the repo in a local `portfolio-archive/` folder (kept in iCloud Documents), and in git history.

**Routes** are hash names: `#top #work #experience #cases #fun #contact`, product views `#animus`,
`#animus-case`, `#animus-play-<piece>` (same for `shastra`), decks `#case-bookmyshow`, `#case-zomato`, album walks `#moon`.

**Rules for copy:** short, plain, first person, no em dashes, no invented facts.

**Traps**
- Drawings in `js/anims.js` share one stylesheet. A new drawing that reuses a class prefix breaks an old one.
- Using the `scale` property together with `transform` scales the translate too. Position with `translate`.
- The résumé link is relative (`Adhokshaj-Wategaonkar-Resume.pdf`). Keep the PDF's filename.
- Shastra's API allows only the `https://adhokshajwategaonkar.github.io` origin.

**Album walks** (added 10 Dec 2026)
- "For fun" sits after Case studies so product work is met first. Its tile is shorter than a product
  tile for the same reason. It is not counted in "two products".
- The tile draws the walk's real route from the side in the walk's own colours, held to a night range
  and eased over time so a scroll does not flash. It holds no album artwork and plays no sound. Page scroll moves the dot, because scrolling is how the walk is walked.
- A walk opens in a frame so Back is always on screen. On wide screens the controls float over the top
  middle, which the walk leaves empty. A strip there would take height the walk's opening screen needs
  at 780px. Under 900px wide the controls sit in a strip above the walk.
- The frame's load event fires seconds before the walk draws. On the published site (same origin) the
  title placeholder stays until the walk adds `in` to its `#gate`, so there is no black gap. If the walk
  ever renames `#gate`, update `openWalk` in `js/app.js`.
- The skill is one "Open source" row under the roles. It is not a role, so it is not in `ROLES`.
- Adding a walk: one entry in `WALKS` (`js/content.js`), one in `ROUTES` (`js/walk.js`), and change the
  line under "For fun" in `index.html`. Two walks sit side by side from 900px up.

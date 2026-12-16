# Context for editing this site

Replaced the multi-page site on 25 Nov 2026. The old site and the dropped assignments are kept
outside the repo in a local `portfolio-archive/` folder (kept in iCloud Documents), and in git history.

**Routes** are hash names: `#top #work #experience #cases #fun #contact`, product views `#animus`,
`#animus-case`, `#animus-play-<piece>` (same for `shastra`), case studies `#case-bookmyshow`, `#case-zomato` (pages), their slides at `#case-<key>-deck`, album walks `#moon`.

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

**Case studies** (rebuilt 10 and 16 Dec 2026)
- Each case opens as a page: a start with two ways in, a story in parts, and a phone concept you can
  use. `CASES` in `js/content.js` names the module with `page`, and `CASE_PAGES` in `js/app.js` maps it.
  The original slides open in the old slide viewer at `#case-<key>-deck`. `#case-<key>-4` still opens slide 4.
- Words and sample data are in `js/cases/bms-content.js` and `js/cases/zomato-content.js`. Change copy
  there and nowhere else. `js/cases/kit.js` holds the page frame and the phone both cases share.
- How the copy is written: short plain sentences, first person, one idea each. No adverbs, no
  "not X but Y", no lists of three for rhythm, no line that sounds like a slogan. Adho rejected a
  wordier version on 16 Dec 2026.
- How the page looks: small type, hairlines, no filled panels, nothing set larger than the title.
  The figures carry the variety from part to part. Adho rejected two earlier looks: one where every
  part had the same three columns, and one with big type and filled, rounded panels ("chunky").
- The findings come from the decks. Do not add to them. Events, venues, restaurants, dishes and prices
  in the concepts are invented.
- The concepts follow the layout of a ticketing app and a food delivery app. Each must keep the strip
  that says whose concept it is, and must never carry a BookMyShow or Zomato logo, wordmark or real
  listing. Nothing in them takes input or payment.
- `assets/decks/bookmyshow/s10.jpg` has the email address and phone number blurred. Do not replace it
  with the original.
- Zomato's scores are reach times impact (81, 54, 35, 30). The deck prints 91 and 63 for the first
  two, which do not match its own reach and impact. The ranking is the same either way.
- `css/cases/cases.css` is loaded by `js/app.js` on every page, because the home cards' covers are in
  it. Its classes start with `bx-` (page), `pa-` (phone app), `zm-` (Zomato screens) and `kc-`
  (covers). A stylesheet in `css/cases/` cannot use `var(--cur-hot)`: the cursor image's address
  resolves from that folder and fails. Inside `.pa`, an svg that is a drawing needs the class `pa-art`,
  or the icon rule shrinks it to 18px.
- Do not put `clip-path` or a transform on `.bx-sol`. On a phone the concept opens as a fixed layer
  from inside it, and either one traps that layer under the top bar.
- The BookMyShow concept works out its dates from today, so it always shows the coming weekend.
- `P.demo` in `bms.js` and `zomato.js` marks a "Show me" case. It ticks nothing in the checklist, and
  opening the main flow from the app's home starts fresh.
- On a phone the open app adds a history entry, so the phone's Back closes the app and stays in the case.
  "Skip to solution" scrolls only. It does not open the app.
- The captions beside the slides (`DECK_BMS`, `DECK_ZOM` in `js/content.js`) must agree with the case pages.
  Where a slide itself is wrong, the caption says so.

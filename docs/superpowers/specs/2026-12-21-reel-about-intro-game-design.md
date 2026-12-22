# Motion Reel, About, home intro and hidden game: design

Date: December 21, 2026
Status: waiting for Eric's approval. Nothing here is built yet.

## What this is for

Four additions to ethayer.design that make it feel more like the work of
someone who designs, animates and builds:

1. **Motion Reel** gets a proper page instead of a video in a large empty space.
2. **About** keeps its content but gets room to breathe and something to look at.
3. **Home** opens once with an animated name, then wipes to the page.
4. **A hidden game** rewards people who poke around.

They are independent. Build and review them one at a time, in that order.

### Goals

- A first-time visitor remembers the name and reaches the page within 2.5 seconds.
- About can be skimmed: the key points show without reading every paragraph.
- The reel page looks like it belongs with the project pages.
- Someone who finds the game wants to show it to someone else.

### Not included

- React, Tailwind, Framer Motion or any other new package.
- A photo or likeness of Eric in the intro.
- Rewriting the About copy, or online leaderboards, accounts or tracking.

### What would make it a failure

- The intro delays or annoys a recruiter, or plays more than once.
- About looks better but loses facts.
- Placeholder text reaches the live site.
- The game slows the home page for people who never open it.

## Rules for all four

- Hugo extended 0.127.0, plain ES modules under `static/js`, and styles where
  their neighbors live: `static/css/scss`, `static/css/styles.scss` (header wave,
  quote bands) and `static/css/case-editorial.css` (project pages). Colors, spacing and timing come from the tokens in
  `static/css/scss/utilities/_tokens.scss`.
- Rebuild `public/` with each piece; Netlify publishes it as committed.
- New script folders, and `js/credits/` once it changes, join the network-first
  list in `static/sw.js`, so returning visitors don't get stale code.
- WCAG 2.2 AA: contrast, keyboard use, visible focus, 44px touch targets
  (24px minimum inside the pixel grid), and a reduced-motion version of
  everything that moves.
- Copy: US English, first person, no em dashes. Never invent clients, dates or
  results.
- Without JavaScript, every page still reads and works. The intro and game
  simply don't appear.

---

## 1. Motion Reel (`/demo/`)

### Today

Three templates exist in `layouts/demo/`. Hugo uses `list.html`, which lacks the
details row and buttons the other two have. That causes the empty space. The
title is forced to capitals by `.reel-title` in `_motion-reel.scss`.

### Design

The page uses the project page layout, top to bottom:

| Part | Content |
|---|---|
| Header | Normal logo and Menu, the graphite band with the frames pattern, "Motion Reel" in sentence case, and the existing subtitle |
| Media | The Vimeo reel at 16:9, overlapping the band as project screenshots do |
| Intro | Short lede beside a facts column |
| Facts | Role: Editor & Motion Designer. Runtime: 0:53. Format: HD on Vimeo. When and Tools appear only once Eric supplies them |
| Story | Three short sections: "What's in it", "How I cut it", "What carried over" |
| Stills | Up to two wide frames from the reel; the section is absent until they exist |
| Notes | Dark notes panel with the frames line art: two or three notes on timing and pacing |
| End | Hire Me and See Design Work buttons |

- The address stays `/demo/`, so existing links keep working.
- There is no previous/next pager, because the reel isn't in the Work list. The
  hidden swipe and arrow keys therefore do nothing here.
- **Placeholders show in local preview only.** Story sections, notes and stills
  that need Eric's facts are marked as drafts, and their text starts with
  `Placeholder:`. `npm run dev` shows them so the full layout can be reviewed.
  The published build leaves them out, with no gap.
- So the page can go live before those facts arrive, with the video, lede, known
  facts and buttons. Each section appears once its real copy replaces the draft.

### Approaches considered

- **Share the project template (chosen).** Move the body of
  `layouts/work/single.html` into a partial used by both. The media slot accepts
  a video embed, and empty facts are skipped. Future project page changes then
  reach the reel too. The existing project pages must build to the same HTML
  apart from whitespace.
- **Copy the template for the reel.** Quicker, but the two would drift apart.
- **Patch the current page.** Fixes the gap, but it still wouldn't match.

Delete the two unused reel templates and any reel-only styles left over.

### Done when

- No empty area at 390, 768, 1280 or 1600px, with drafts shown and with them left
  out, and the title is in sentence case.
- The published page contains no `Placeholder:` text.
- The video plays, and the frame reserves its space so nothing jumps.
- All project pages are unchanged.

---

## 2. About

### Today

About has 863 words and no images. "Design Systems, Two Teams" holds 532 of
them, including 11 bullets (about 200 words) across five entries. Each company
already has a full story page.

### Design

- **Space.** Sections are separated by `--space-section` (48 to 112px) instead of
  3em. Text stays at a comfortable line length.
- **Core Strengths.** Three columns from 992px, stacked below that.
- **Quote bands.** The two quotes ("Skilled Communicator" and "Smooth Operator")
  each get one line-art drawing from `static/images/hero-art`, bleeding off the
  right edge: `flow` and `modules`. Hidden below 768px, where it would sit
  behind text. The drawings are white and these bands are pale, so use them as
  masks filled with a soft tint of `--color-accent`.
- **Where I Started.** A 16:9 reel still that links to Motion Reel. Until Eric
  supplies one, the frames line art fills that space on a dark panel.
- **Company media.** One large clip opens each company's row, at its own shape
  (both are close to 4:3):

| Company | File in `static/images/timeline/` | Shows | Size |
|---|---|---|---|
| CoBank | `cobank/agrikit-2025.mp4` | The design system site in use | 245 KB, 14.5 s |
| Health Scholars | `health-scholars/vr-survey-v2.mp4` | A survey panel in VR | 111 KB, 20 s |

  Both are muted with visible controls, don't autoplay, load only on play, and
  have a poster image and a caption. I passed over the workshop photos because
  coworkers' faces are recognizable and one shows a draft slide on screen.
- **Show details.** The 11 bullets move into a native `<details>` in each of the
  five entries that have them. Headings, summaries and metrics stay visible.
  Printing opens them all.

### Approaches considered

- **Space, media and toggles (chosen).** Removes the wall of text without losing
  content.
- **Space and media only.** Nothing to click, but the page becomes much longer.
- **Cut the timeline to two cards.** Shortest, but About loses its strongest
  evidence.

### Done when

- Every word on today's page is still in the HTML.
- With details closed, no more than two screens of plain text pass at 1280px
  without an image, line art or color band.
- Toggles work by keyboard and touch, and text over line art passes AA.

---

## 3. Home page intro

### Design

A full-screen layer in the site's navy covers the home page, then leaves:

| Time | What happens |
|---|---|
| 0 to 0.9s | The ERIC THAYER lettering traces in outline, letter by letter |
| 0.9 to 1.5s | Light sweeps left to right and fills the letters with the header gradient |
| 1.5 to 1.7s | Hold |
| 1.7 to 2.3s | The layer wipes upward with the header's wave as its edge, revealing the page |

- It uses the logo's own letter shapes from `site-title.html`, split into one
  path per letter, so there is no font to wait for.
- **Change from the pasted example:** a wave wipe replaces the growing circle,
  to match the header. The example's later scenes and portrait are left out.

**When it plays**

- Only on the home page, and only on someone's first visit to the site. Visiting
  any page counts, and is remembered in that browser.
- Never with reduced motion, without JavaScript, or when browser storage is
  unavailable (it would otherwise replay every time).
- `?intro` replays it, except with reduced motion.

**Never in the way**

- The decision is made in the page head before the first paint, so the page
  never flashes first.
- Any click, tap, key or scroll skips straight to the wipe.
- The page underneath loads normally and stays available to screen readers and
  search engines. The layer is hidden from both.
- CSS alone ends the animation, so a script error can't leave the page covered.

### Approaches considered

- **CSS and a small script (chosen).** A few KB, inline, and no dependencies.
- **The pasted React component.** Needs React, Tailwind and Motion on a site that
  uses none of them, for a two-second effect.
- **A video or Lottie file.** Heavier, less sharp, and hard to match to the page.

### Done when

- It plays once in a fresh browser and not on reload or on return from another page.
- The page is usable by 2.5s, or at once when skipped.
- Largest Contentful Paint on the home page is no more than 100ms slower than
  before, measured in Chromium at mobile size.

---

## 4. Hidden game

### How people find it

- **The word "AI"** in the home title. It looks like the rest of the title until
  hover or keyboard focus, when a small wave underlines it. Click to play.
- **Play the Hidden Game** in the Credits dialog on `/versions/`. Credits closes
  and the game opens.
- **`?play`** on the home page address opens it directly, for sharing.

The game opens in a full-screen dialog with a Close button. Esc also closes it,
and focus returns to where it was. The code loads only on opening.

Credits currently says `?credits` works on any address, but it works only on
`/versions/`. Correct that tip as part of this piece.

### Option A: Drift Patrol (Eric's pick, recommended)

> An agent is shipping components. Catch the ones that drifted from the design
> system before they go live.

- The approved button stays pinned at the top. Copies travel across the screen,
  most correct and some with one thing wrong.
- **Tap the wrong ones.** Drift gets subtler over 60 seconds: color, then
  corners, then padding, then type weight. Speed rises too.
- **Score:** a catch earns 10 points, plus 2 for each catch in a row just before
  it, to a maximum of 20 per catch. A wrong tap costs 5. Drift that gets past
  costs nothing but counts as "shipped to production". Both end the run of
  catches. The score never goes below zero.
- **End screen:** caught, shipped, false alarms, score and best score, with
  Play Again and a link to the Agentic Orchestrator project.
- **Keyboard:** left and right arrows choose a component, Space flags it.
- **No Timer mode:** 20 components, one at a time, each marked Ship or Flag. It
  is the default with reduced motion, and each component's name states its color,
  corners, padding and weight, so it works with a screen reader. It scores the
  same way and keeps its own best score.
- Drift never depends on hue alone: wrong colors also differ in lightness.
- The game pauses when the tab is hidden. There is no sound.

**Why this one:** it takes seconds to learn, "AI" is the natural way in, and it
shows what Eric does without explaining it.

### Option B: Pixel Loop (the playful alternative)

> Draw a picture and hear it play.

- Eric's pixel art and music ideas in one toy: a 12 by 12 grid where a line
  sweeps left to right and plays each filled square.
- Height sets the note, on a five-note scale, so any drawing sounds good. Four
  site colors are four sounds: pluck, bass, bell and drum.
- Play/Stop, tempo, Clear, Surprise Me and Save Image. It opens with a small
  drawing already in place, and the last drawing is kept in that browser.
- Drag to paint, or use arrow keys and Space. Sound starts only after Play is
  pressed.
- There is no score and no way to lose.

**Trade-off:** more charming and easier to share, but it says less about Eric's
work, and it is silent for anyone with their sound off.

### Recommendation

Build Drift Patrol now. Pixel Loop would suit a later release, opened from
Credits, and could reuse the same dialog. Don't build a multi-game menu ahead of
that.

The other ideas were **Teach the Agent** (put rules in order; slower, and needs
designed levels) and **Token Stack** (falling blocks; familiar, but it could be
on anyone's site).

### Build notes

- HTML elements, not canvas, so the components use real site styles and work with
  assistive technology.
- Rules, scoring and difficulty live in their own module with no page access, so
  they can be tested with `node --test`.
- Best score is stored in the browser. If storage fails, the game still works.

### Done when

- It can be opened, played, finished and closed by touch, mouse and keyboard.
- The home page downloads no game code until it is opened.
- The home title still reads as one sentence to search engines and screen readers.
- Tests cover scoring, runs of catches, difficulty steps, and that every drifted
  component differs from the approved one in exactly one way.

---

## Checks for every piece

- Production build, `git diff --check`, and `node --test scripts/*.test.mjs`. One
  existing test already fails without these changes; no new failures.
- WebKit and Chromium at 390, 768 and 1280px, with keyboard only and with reduced
  motion.
- Contrast measured on new text, including text over line art.

## What Eric supplies

| Needed | For | Until then |
|---|---|---|
| Year or years of the reel, and tools used | Motion Reel facts | Those facts are left out |
| Clients or projects shown, and what he did | Motion Reel story | Placeholders, in local preview only |
| Two or three notes on timing and pacing, and what carried over to design systems | Motion Reel notes and last story section | Placeholders, in local preview only |
| Two or three stills | Motion Reel, and "Where I Started" on About | Stills section absent; line art on About |

## Left to the builder

File and class names, exact easing, drawing positions within the bands, caption
wording from the existing story pages, and Drift Patrol's speed curve, tuned by
playing it.

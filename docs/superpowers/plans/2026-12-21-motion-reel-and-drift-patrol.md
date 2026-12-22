# Motion Reel and Drift Patrol: build steps

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to
> implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Give `/demo/` the project page layout, and add the hidden game behind
the word "AI", the Credits dialog and `?play`.

**Architecture:** The project page body becomes one partial that both the work
pages and the reel use. The game is split into rules (pure, tested), a dialog
that draws them, and a tiny launcher that loads the dialog only when opened.

**Tech stack:** Hugo 0.127.0, SCSS and CSS, plain ES modules, `node --test`.

**Spec:** `docs/superpowers/specs/2026-12-21-reel-about-intro-game-design.md`
(sections 1 and 4). About and the home intro get their own plan later.

## Global constraints

- No new packages. Tokens from `_tokens.scss` for color, spacing and timing.
- WCAG 2.2 AA; 44px touch targets; reduced motion respected.
- US English, first person, no em dashes, no invented facts.
- Works without JavaScript; the game simply doesn't appear.
- Changes stay uncommitted until Eric asks for a commit.

## Review focus

- A moving button tapped as it leaves: counts once, never as both caught and shipped.
- Tab hidden or phone locked mid-round: the clock stops, nothing ships meanwhile.
- Double tap or tap plus click on one component: scored once.
- Browser storage blocked: the game plays, only the best score is lost.
- Closed mid-round and reopened: starts clean, with no loop left running.

---

### Task 1: One project page body, shared

**Files:** create `layouts/partials/3_modules/case-study.html`; modify
`layouts/work/single.html`, `layouts/partials/2_components/process-log.html`.

**Produces:** `{{ partial "3_modules/case-study.html" . }}`. New optional front
matter: `vimeo` (id) and `vimeoTitle` for the media slot, `next` (`href`,
`label`, `secondary`) for closing buttons, and `draft = true` on any `story`,
`process` or `gallery` entry, which shows only under `hugo server`.

- [ ] Move everything inside `<main>` to the partial. Skip `When` if empty.
- [ ] Filter drafts with `hugo.IsServer`. Show the pager only in the Work and
      Clients sections.
- [ ] Build, then diff every built work and client page against the copy saved
      before the change, ignoring whitespace. Expected: no differences.

### Task 2: The reel page

**Files:** modify `layouts/demo/list.html`, `content/demo/_index.md`,
`static/css/scss/components/_motion-reel.scss`,
`static/css/case-editorial.css`; delete `layouts/demo/single.html`,
`layouts/demo/index.html`, `layouts/partials/2_components/media-video-motion-demo.html`.

**Consumes:** Task 1's partial and front matter.

- [ ] Check nothing else uses the three files, then point `list.html` at the partial.
- [ ] Front matter: known facts only (role, runtime 0:53, format), drafts for the rest.
- [ ] Replace the reel styles with one 16:9 frame.
- [ ] Add a test to `scripts/portfolio-tools.test.mjs`: published `/demo/` has the
      Vimeo player and no `Placeholder:`.
- [ ] Look at it at 390, 768, 1280 and 1600px, both published and in preview.

### Task 3: Game rules

**Files:** create `static/js/game/rules.js`; test `scripts/drift-patrol.test.mjs`.

**Produces:**

```js
DURATION        // 60000 ms
UNTIMED_COUNT   // 20
APPROVED        // { color, corners, padding, weight }
kindsAt(ms)     // ['color'] then corners at 15 s, padding at 30 s, weight at 45 s
crossingAt(ms)  // ms to cross the stage, gets shorter
gapAt(ms)       // ms between components, gets shorter
createDealer(random = Math.random) // .next(ms) -> { drift: string|null, props }
newScore()      // { points, run, bestRun, caught, shipped, falseAlarms }
judge(score, component, flagged)   // -> { score, result, points }
describe(props) // "Color violet, corners rounded, ..."
```

`result` is `caught`, `false-alarm`, `shipped` or `correct`.

- [ ] Write the failing tests: catches earn 10, 12, 14, 16, 18, 20, 20; a wrong tap
      costs 5, never below zero, and ends the run; shipped drift costs nothing and
      ends the run; a correct component left alone changes nothing; difficulty
      steps; every drifted component differs in exactly one property over 5,000
      deals; no more than four correct components in a row.
- [ ] Run `node --test scripts/drift-patrol.test.mjs`: fails, module missing.
- [ ] Write `rules.js`. Run again: passes.

### Task 4: The game dialog

**Files:** create `static/js/game/element.js`, `static/css/drift-patrol.css`.

**Consumes:** Task 3. **Produces:** `openDriftPatrol(): Promise<void>`.

- [ ] Native `<dialog>` with start, play, paused and end views. Native Esc and
      focus return; no hand-made focus trap.
- [ ] Timed play: three lanes, real buttons moved by transform from one game clock.
      Flag on `pointerdown`, or arrows then Space. An item leaves the live list the
      moment it is judged.
- [ ] No Timer play: one component, Ship It and Flag It, result announced politely.
      First choice when reduced motion is on.
- [ ] Pause when hidden; stop the loop on close; wrap storage in `try`.

### Task 5: Ways in

**Files:** create `static/js/game/launch.js`; modify `project-samples.html`,
`footer.html`, `data/credits.toml`, `static/js/credits/element.js`, its
`types.d.ts`, `static/css/styles.scss`, `static/sw.js`.

**Consumes:** `openDriftPatrol()`.

- [ ] Launcher on home and `/versions/`: turns the "AI" span into a button, handles
      `[data-game-open]` links, and opens on `?play`.
- [ ] Credits entry is a real link to `/?play`; the launcher opens it in place.
- [ ] Correct the `?credits` tip. Add `game/` and `credits/` to the network-first list.

### Task 6: Play-test and final checks

- [ ] In WebKit and Chromium: open from all three ways in, play a round by touch,
      mouse and keyboard, finish both modes, close with Esc and Close, reopen.
- [ ] Each Review Focus line, driven in the browser.
- [ ] Home loads no `element.js`, `rules.js` or `drift-patrol.css` before opening.
- [ ] Contrast on game text; screenshots at 390, 768 and 1280px.
- [ ] Production build, all tests, `git diff --check`, then one fresh review.

# Performance and accessibility plan

Audited 2026-12-23 at v6.3.0. No site code has changed yet.

## Where the site stands

The core pages are already fast and score well. What is left is mostly what automated scores miss.

| Lighthouse, 10 production pages | Mobile | Desktop |
|---|---|---|
| Performance | 93 to 99 | 99 to 100 |
| Accessibility | 98 to 100 | 98 to 100 |
| Largest Contentful Paint (LCP) | 1.6 s to 3.2 s (Contact is slowest) | 0.5 s to 0.9 s |
| Layout shift on load | 0 | 0.01 or less |

**How it was checked**

- Lighthouse against ethayer.design, one run per page and device, so small score differences are noise.
- axe on every built page except the internal `_404`, `_questions`, `temp` and snippet files, at 390 px and 1440 px, plus an overflow check at 320 px.
- Before-and-after pixel comparison of keyboard focus, and text contrast measured over gradients and images.
- A clean Hugo 0.127.0 build on Linux reproduced the committed `public/` exactly.

**Not checked:** screen readers, real iPhones or Android phones, field data (the site has no analytics), and captions on the YouTube embeds. The Vimeo reel on `/demo/` was refused from the test machine by a bot check, so open it once by hand.

## Ranked list

"Visual" marks items that change something a visitor can see. Those need your approval before they ship.

### Must fix

| # | Problem | Evidence | Fix | Visual |
|---|---|---|---|---|
| M1 | **An old résumé PDF with three phone numbers is public.** `data/resume.toml` says public versions leave the phone number out. | `/Eric-Thayer-Resume-UI-UX-Designer-and-Front-end-Developer.pdf` returns 200. Nothing on the site links to it. | Delete it from `static/` and `public/`, and redirect the address to `/resume/`. | No |
| M2 | **Keyboard focus is nearly invisible on text links** (WCAG 2.4.7). | `_normalize.7.0.scss` sets `:focus { outline: none }`. Inline links on Home, About, Résumé, Tools, Versions and case studies change only their text color; none of the changed pixels reach 3:1. | Remove the reset. Add one `:focus-visible` ring using `--color-focus`, and `--color-accent-on-dark` on dark surfaces. | Yes, on focus |
| M3 | **Two link states fail contrast** (WCAG 1.4.3). | Footer version link on focus: purple on teal, 1.46:1. First Core Strengths link on hover and focus: gold on white, 2.21:1. | Keep the footer link white. Keep strength link text dark and put the color in the underline. | Yes, on hover and focus |
| M4 | **The service worker makes every new visitor download 948 KB they never use.** The mobile home page itself is 161 KB. | `sw.js` precaches the Merchants and Curiteva home page images. No built page uses either one. | See decision 1. At minimum, delete those two lines and raise the cache version. | No |
| M5 | **Eight abandoned pages are live and hold most of the axe failures**: missing titles, missing `lang`, 2.14:1 text, and 3,281 px of sideways overflow. | `/articles/`, `/process/`, `/prototypes/`, `/prototypes/sublist/`, `/dmns/`, `/styleguide/`, `/wip/`, `/temp/`. No current page links to them. `/_404/` and `/contact/_questions/` are also published by accident. | Remove them and redirect to the closest current page. | Removes pages |
| M6 | **Thank You and 404 have no main landmark, so "Skip to Main Content" goes nowhere.** | `#main` does not exist. The footer also sits inside the `<header>`. | Add `<main id="main">` and move the footer out of the header. | No |
| M7 | **"Visit v5.5.0" on the Versions page is a dead link.** | `archive-v5--ethayer.netlify.app` returns 404. | Restore the Netlify branch deploy, or remove the link and the "kept online" line. | No |

### Should fix

| # | Problem | Evidence | Fix | Visual |
|---|---|---|---|---|
| S1 | **Google Fonts blocks first paint.** | The largest render-blocking request on mobile. Lighthouse estimates 590 to 810 ms saved on the pages sampled by clearing blocking requests. | Serve a DM Sans variable subset from the site and preload it. Keep the same axes so type looks identical. | No |
| S2 | **Browsers recheck every file on every visit.** | All assets send `max-age=0, must-revalidate`. `.gitignore` also ignores `_headers`, so a headers file would never be committed. | Set headers in `netlify.toml`: one year for fonts and hashed files, one week for images, revalidate for HTML and unhashed JS. | No |
| S3 | **Every page loads three scripts that current pages do not need.** | lazysizes and fslightbox are 11.6 KB compressed. Only the M5 pages use lazysizes; nothing uses fslightbox. fontfaceobserver only toggles a class. | Remove all three after M5 and S1. Replace the `.fonts-loaded` gate with `font-display: swap`. | No |
| S4 | **Phones get desktop-size case study images.** | 204 KB of 399 KB is avoidable on CoBank and 108 KB of 287 KB on Merchants. | Build 480, 800 and 1280 px WebP versions in Hugo and add `srcset` and `sizes`. | No |
| S5 | **The Health Scholars story weighs 3.1 MB on desktop and 1.6 MB on mobile.** | YouTube player code loads during the first visit even with `loading="lazy"`. All 16 videos preload metadata. `facilitator-menu.mp4` alone is 5.8 MB. | Show a poster and load YouTube on click. Use `preload="none"` with posters. Re-encode the largest file. | Yes, embeds |
| S6 | **One video has sound and no captions** (WCAG 1.2.2, level A). | `voice-recognition.mp4`, 47 seconds. The other 16 local videos are silent. | If it has speech, add a caption file, and treat this as a must fix. If it does not, strip the audio. | No |
| S7 | **The résumé PDF has no accessibility tags or language.** | Both are absent from the current file. Screen readers get no headings or lists. | Export it again as a tagged PDF with a title and language. | No |
| S8 | **Landmark and heading gaps on current pages.** | `/work/` jumps from h1 to h3. Résumé, Thank You and 404 have unnamed navigation. The footer list is labelled "contact-nav". | Add a hidden h2 per Work tab and give each nav a plain name. | No |
| S9 | **Contact form errors are announced too early.** | `aria-describedby` always points at the error, and hidden text still counts, so "Enter your name" can be read before anyone makes a mistake. | Attach the description and `aria-invalid` only when the field is invalid. | No |
| S10 | **Nothing stops these problems coming back.** | CI checks PR titles and releases only. | Add build, axe, link and page-weight checks to pull requests. | No |

### Nice to have

| # | Item | Evidence |
|---|---|---|
| N1 | Split page-specific CSS out of the main file | About 31 KB of the 36 KB stylesheet goes unused per page, but it is cached after the first load once S2 ships |
| N2 | Delete unreferenced media | About 72 MB of the 101 MB of media in `public/` has no reference. Helps clones and deploys, not visitors. Review the list first |
| N3 | Shrink the About timeline posters | Two JPEGs, 215 KB, load while their details are closed |
| N4 | Make the footer version link at least 24 px tall | It is 31 by 16 px on phones |
| N5 | Reserve space in the CoBank timeline intro | 0.074 layout shift on mobile, under the 0.1 limit |
| N6 | Compile the stylesheet once | `head.html` runs the SCSS pipeline twice and uses one result |
| N7 | Shorten the first-visit intro | It covers the page for about 3 seconds. Any input skips it. This is your motion design, so it stays unless you say otherwise |

## Implementation

Seven pull requests, in this order. Each one can ship alone, except that step 5 needs step 4. Every step ends with a `hugo --minify` build committed in `public/`.

| Step | PR title | Covers | Size | Main files | Done when |
|---|---|---|---|---|---|
| 1 | `fix: remove the old résumé PDF and dead archive link` | M1, M7 | Small | `static/`, `static/_redirects`, `data/versions.toml` | The old PDF address redirects; the Versions page has no 404 links |
| 2 | `fix: show keyboard focus on every link` | M2, M3 | Small | `_normalize.7.0.scss`, `_typography.scss`, `_strengths.scss`, footer SCSS | Tabbing through every core page shows a ring of at least 3:1, and all link states pass 4.5:1 |
| 3 | `perf: stop the service worker precaching unused images` | M4 | Small | `static/sw.js`, `main-js.html` | A new visitor's worker downloads 0 KB of images; a returning visitor loses the old caches |
| 4 | `fix: retire old pages and repair landmarks` | M5, M6, S8, S9 | Medium | `content/`, `layouts/`, `static/_redirects` | axe reports no violations on any published page; old addresses redirect |
| 5 | `perf: self-host DM Sans and drop unused scripts` | S1, S2, S3, N6 | Medium | `head.html`, `main-js.html`, `_mixins.scss`, `netlify.toml` | No request to Google; headers verified on a deploy preview; before-and-after screenshots match |
| 6 | `perf: right-size images and video` | S4, S5, S6, S7, N3, N5 | Medium | `case-study.html`, `deep-dive-media.html`, media files | Health Scholars loads under 700 KB on mobile; case studies under 250 KB |
| 7 | `ci: check builds, accessibility, links and page weight` | S10 | Medium | `.github/workflows/`, `scripts/` | A PR with a broken link, an axe violation or stale `public/` fails |

N1, N2 and N4 are follow-ups.

### Risks

- **Step 3:** a service worker outlives the page that installed it. Deleting `sw.js` would leave the old one running for returning visitors. If you remove it, ship a replacement that clears the caches and unregisters itself, and keep that file for at least a year.
- **Step 5:** the display font and DM Sans are both gated by `.fonts-loaded`. Removing the gate touches every heading, so compare screenshots of all core pages before merging.
- **Step 5:** `js/site-menu/`, `js/game/` and the other modules have fixed names. They must not get a long cache lifetime until they are fingerprinted.
- **Step 1:** the repository is public, so the old PDF stays in its history after deletion. Removing it from history means rewriting `main` and every tag, which breaks existing clones. If any number belongs to someone else, that may be worth it.

## Decisions for you

1. **Service worker: remove it or trim it?** I recommend removing it. Netlify's CDN and the headers in step 5 cover speed, and it adds stale-file risk (`data/life.toml` already documents a workaround for it). The cost is offline reading.
2. **Old pages: redirect or restore?** I recommend redirecting. Fixing eight unlinked pages costs more than they return.
3. **Résumé PDF: rewrite Git history?** I recommend it only if a number belongs to a reference or another third party.

# Product and UX opportunities

Reviewed 2026-12-23 at v6.3.0, alongside the [performance and accessibility plan](2026-12-23-performance-accessibility.md).

An item is here only if it helps a hiring manager decide, or removes work or risk for you. These are judgments from reading the site and code. There is no analytics or user research behind them, which is why measurement comes first.

## Status, 2026-12-24

| Item | State |
|---|---|
| U1, U2, U4, U5, U7, U8 | Built |
| U3 | Built, and off by Eric's choice (`data/availability.toml` is empty) |
| U6 | Done on Home: a poster lead with a bento grid under it, chosen in `data/featured.toml`. The Work grid is unchanged |
| A1 | Built and off until `params.analytics.websiteId` is set in `config.toml` |
| A2, A3, A4, A5 | Built. A2 and A5 still need a real Netlify deploy preview to confirm |
| A6 | Dropped: there is one editor |

U5 leaves the sitemap and `robots.txt` to pull request #25, which already has them. `baseURL` stays "/" so deploy previews load their own files; full addresses come from `params.siteURL` instead.

## The main finding

**The home page makes a strong claim and then sends people to the thinnest proof.** The first link in the hero, "design systems", opens the CoBank case study. Its story is 25 words long. The evidence already exists elsewhere:

- The résumé has 40% less feature development time, 33% fewer drift-related release fixes, and 37% fewer performance and accessibility errors.
- `/timeline/cobank/` has the full story, and the case study does not link to it.
- The home page has a quote from CoBank's Director of UX.

Fixing that page is worth more than any new feature here.

## For hiring managers and visitors

| Rank | Item | Why it matters | What to build | Size |
|---|---|---|---|---|
| U1 | **Rebuild the CoBank case study** | It is your strongest work and your most prominent link. It also says "November 2026" for a role that began in December 2023. | Problem, constraints, your decisions, results. Add the three metrics, the Matt Timmons quote and a link to the full story. Uses the existing template. | Medium, mostly writing |
| U2 | **Make the next step obvious** | Résumé is not in the menu. The Résumé page has no menu, only a back arrow. Home, Work, Tools and case studies have no contact link in their main content. | Add Résumé to the menu, use the main menu on the Résumé page, and end each case study with "View Résumé" and "Contact". | Small |
| U3 | **State your availability** | The Contact page explains your values but not the role you want, remote or on-site, or timing. Those are screening questions. | One line on Contact and Résumé, set in one data file so it stays current. | Small |
| U4 | **Show what each project is on phones** | Card descriptions appear on hover or focus only. On touch, 12 cards show a name and artwork, so "Slab16" or "Token Map" explains nothing. | Show the tagline at rest when the device has no hover. Desktop stays as it is. **Changes an approved card design.** | Small |
| U5 | **Fix link previews and search descriptions** | Portfolio links get shared in Slack and email, where yours show no image. Every page also has the same generic description, because `head.html` ignores the one in each page's front matter. | Per-page description, share image and canonical address. Set the real `baseURL` so the sitemap has full addresses, and add `robots.txt`. | Small to medium |
| U6 | **Lead with the best three or four projects** | All 12 cards have equal weight, but story length runs from 25 to 384 words. A visitor who picks at random may land on a 27-word page. | Feature CoBank, Univia, Integrity Infrastructure and one more. Expand or demote the five under 100 words: Slab16, Token Map, Claude Ledger, Frontend Academy, DMNS Redesign. **Changes an approved grid.** | Medium |
| U7 | **Rewrite the Thank You page** | "Sometimes I miss a few" is the last thing a recruiter reads after contacting you. | Confirm it was sent, give a reply time you can keep, and link to the résumé and CoBank. | Small |
| U8 | **Remove the leftover advent numbers** | The CoBank page shows a large "16" on phones with no explanation. It is the advent calendar day. | Show `adventDay` only on the Advent 2026 project. | Small |

## For you and content editors

| Rank | Item | Why it matters | What to build | Size |
|---|---|---|---|---|
| A1 | **Measure what people do** | There is no analytics, so nobody can tell whether U1 to U8 worked. | A cookieless tool, plus events for résumé download, form sent and outbound project clicks. Check that it needs no consent banner. | Small |
| A2 | **Build on deploy instead of committing `public/`** | Every content edit needs a local Hugo build and commits generated files; `public/` holds 644 of about 1,500 tracked files. No browser-based editor can work until this changes. | Let Netlify run Hugo 0.127.0, which `netlify.toml` already names, and stop tracking `public/`. Update the release workflow and make `scripts/hugo.sh install` work on Linux; it only downloads the macOS build. | Medium |
| A3 | **Replace the outdated content templates** | `archetypes/case-studies.md` creates fields that only retired layouts could use. A new case study today means copying an old one. | One template per content type with the current fields and short notes. | Small |
| A4 | **Check content automatically** | The dead v5.5.0 link went unnoticed. | Extend CI step 7: required fields, alt text, share image, and a weekly outbound link check that opens an issue. | Small |
| A5 | **Preview drafts at a shareable address** | Some drafts appear only under `npm run dev`, so nobody else can review them. | Show drafts on Netlify deploy previews with a "Draft" label. Needs A2. | Small |
| A6 | **Browser-based editing, if someone else will edit** | Useful for a second editor. For you alone, the TOML files are faster. | A Git-based CMS such as Sveltia or Decap at `/admin/`. Needs A2. It would probably strip the instructions written as comments in `data/*.toml`, so move those into field hints. Test one file first. | Large |

## Considered and left out

| Idea | Why not |
|---|---|
| Site search or skill filters | 12 case studies do not need them. Better curation (U6) solves the same problem. |
| Blog | The old Articles page was abandoned. An empty blog hurts more than none. |
| "Ask my portfolio" chatbot | Ongoing cost and a risk of wrong claims about you. The WebMCP tools already show the skill. |
| Dark mode | A second theme for every hero palette and poster, with no effect on hiring. |
| Admin dashboard | An analytics tool and Netlify's form inbox cover it. |

## Suggested order

1. **A1** first, so there is a baseline.
2. **U2, U3, U5, U7, U8**: small changes across the whole site.
3. **U1**, then **U6**. These depend on your writing, not code.
4. **A2**, then **A3, A4, A5**.
5. **U4** once you approve the card change. **A6** only when a second editor exists.

Accessibility and performance steps 1 to 3 come before all of this.

## What I need from you

1. Is there a real second content editor, or is it only you? That decides A6.
2. What role, location and timing should U3 say?
3. Which CoBank details and figures are cleared for a public case study?
4. Do you approve the visible changes in U4 and U6?

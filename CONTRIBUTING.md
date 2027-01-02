# Contributing

## Releases and versioning

Versions follow [semver](https://semver.org) and are published automatically
on merge by [semantic-release](https://github.com/semantic-release/semantic-release)
from [Conventional Commits](https://www.conventionalcommits.org). There are no
release PRs.

Flow: branch → PR with a conventional title → squash merge → the Release
workflow publishes the version within a minute or two.

| PR title / commit | Release |
|---|---|
| `fix: …` | patch (6.0.0 → 6.0.1) |
| `feat: …` | minor (6.0.0 → 6.1.0) |
| `feat!: …` or a `BREAKING CHANGE:` footer | major (6.0.0 → 7.0.0), for a full redesign |
| `perf: …` | patch |
| `docs` `style` `refactor` `test` `build` `ci` `chore` | none |

Suggested scopes: `home`, `work`, `clients`, `resume`, `versions`, `theme`,
`footer`, `content`.

What a release updates, without hand edits, in one
`chore(release): X.Y.Z [skip actions]` commit on `main`:

- `package.json`, `package-lock.json`, `CHANGELOG.md`
- `config.toml` `params.versionTag`, the version shown in the footer
- `data/versions.toml`, which lists one entry per major version on
  `/versions/`. A minor or patch release updates that major's version and date
  and keeps its summary. A new major adds an entry whose summary comes from the
  first three changelog items; reword it in a follow-up `docs:` PR.

It also tags `vX.Y.Z` and creates the GitHub release. Netlify deploys the
merge first (still showing the old version) and then the release commit.
The commit says `[skip actions]`, not `[skip ci]`, because Netlify skips
`[skip ci]` commits too and the site would keep the old version.

Config: `.releaserc.json`. Workflow: `.github/workflows/release.yml`. Don't
edit versions or `CHANGELOG.md` by hand; semantic-release owns them.

### Release token

`main` only accepts pull requests, and the built-in Actions token can't get
past that rule, so the release commit is pushed with a repository admin's
token:

1. On GitHub, open Settings → Developer settings → Fine-grained tokens and
   generate one with access to this repository only.
2. Under repository permissions, set **Contents**, **Issues** and
   **Pull requests** to read and write.
3. In this repository, open Settings → Secrets and variables → Actions and save
   it as a repository secret named `RELEASE_TOKEN`. The older
   `RELEASE_PLEASE_TOKEN` secret also works.

Tags, releases and "released in" comments appear under your account. When the
token expires, the Release job fails until you replace the secret.

## Building locally

Hugo extended 0.127.0 (0.128+ removed `resources.ToCSS`):

The npm scripts run that version from `~/.local/hugo-0.127` (or `$HUGO`),
whatever `hugo` is on your PATH:

```sh
npm ci
npm run hugo:install   # once: downloads Hugo extended 0.127.0
npm run dev            # http://localhost:1313 with live reload; leaves public/ alone
npm run dev:phone      # same, for a phone on your Wi-Fi: open the address it prints
npm run build          # hugo --minify, writes public/ (not committed)
npm test               # after a build: unit tests, then content checks
```

Netlify runs the same build on every deploy, with the Hugo version pinned in
`netlify.toml`. To undo a bad deploy, publish the previous one from the Deploys
page in Netlify.

Plain CSS, templates and content live-reload. Hugo doesn't recompile SCSS
under `static/` in watch mode, so `npm run dev` restarts Hugo when an `.scss`
file or `static/css/site.css` changes: refresh the browser once the restart
finishes.

## Where styles go

- `static/css/scss/**`: Sass partials, imported by `static/css/styles.scss`
  (imports only). Use them when you need Sass variables, mixins or `mix()`.
- `static/css/site.css`: plain CSS, added after the compiled Sass in one
  stylesheet. Hugo 0.127's LibSass misreads modern CSS such as
  `clamp(1rem, 2vw + .5rem, 2rem)`, so write anything modern here, as is.
  No Sass variables, `//` comments or nesting: use custom properties.

## Writing content

```sh
npm run new work/my-project.md     # case study
npm run new clients/client-name.md # client or product work
```

The new file lists every field with a note. It starts as a draft: drafts show
under `npm run dev` and on pull request previews, labelled "Draft", and never on
the live site. Single story, process and gallery entries can be drafts too.

- **Link previews:** each page uses its own `description` (or `summary`) and
  `image`. Pages without a picture use `static/images/share/default.png`.
- **Résumé PDF:** a print of the Resume page. After changing `data/resume.toml`,
  open `/resume/` in Chrome, print to PDF (Letter, background graphics on, headers
  and footers off) and save it over `static/files/Eric-Thayer-Design-Engineer-Resume.pdf`.
- **Availability:** `data/availability.toml` fills one line on Contact and Resume.
- **Analytics:** off until `params.analytics.websiteId` is set in `config.toml`.
  Counts page views, résumé downloads, email clicks, sent contact forms and
  visits to live projects.
- **Checks:** every pull request runs `npm test`. A weekly job opens an issue
  when a link to another site dies.

## Pitch pages

`/for/<company>/` pages are written for one company and reachable only by link:
no menu, search, sitemap or list shows them. They aren't private, since this
repository is public. Words, proof and theme are in `data/pitches/<company>.toml`,
and the shared layout is `layouts/for/single.html`.

## Home page projects

`data/featured.toml` picks the projects on the home page: `lead` for the poster
cards, and one `[[bento]]` entry per tile in the grid under them. The comments
in that file give each tile shape and its screenshot size. Screenshots go in
`static/images/bento/`. A path with no page stops the build.

## Design tokens

Colors, type, spacing, radii, motion, wave edges and header sizes are CSS
variables in `static/css/scss/utilities/_tokens.scss`. Use them in SCSS, plain
CSS or inline styles instead of raw values:

- Pick a theme token by role: `var(--color-accent)`, `var(--color-text-muted)`,
  `var(--space-section)`.
- Use a primitive (`--color-navy-900`) only when no role fits.
- Need a new color? Add the primitive, then a theme token that names its job.
- Sass variables stay for media queries, `mix()` and `rgba()`, which need the
  value at build time.

## Design library

`/library/` shows each reusable part: the real thing, how to use it, and its
source. **Show first, then tell briefly.** Draw what you can, and keep the few
words that help. It is linked from the Credits dialog and kept out of search (`noindex` in
`content/library/_index.md`).

- **Before building something new,** look for a pattern that already does the job.
- **Changing a part's rules or markup?** Update its page in the same pull request.
- **Choosing a level:** one folder each, in the order of atomic design.
  - `foundations`: values, such as color. Nothing to place on a page.
  - `components`: one element, or a few, doing one job (atoms and molecules).
  - `patterns`: a whole section of a page (organisms).
  - Templates and pages can follow later, each as a new folder with an `_index.md`.
- **Adding a part:** `npm run new library/components/name.md`, then put its example in
  `layouts/partials/patterns/name.html`. Call the real component there, so the
  example can't fall behind it. The folder sets its address and breadcrumbs.
- **Drawing a rule:** each rule is a do beside a don't, with a caption of four
  words at most and a reason of 15 at most. A picture is one line of front
  matter, such as `"btn.on 12 30 44 20, btn.open.on 64 30 44 20"`. The shapes are listed in
  `layouts/partials/1_elements/pattern-art.html`.

`npm test` checks the library after the content checks. It fails when:

- a pattern page is missing its intro, picture, rules or example, or names a file, page
  or token that no longer exists
- a caption runs past four words, or a reason past 15
- a stylesheet has more raw hex colors than `scripts/pattern-baseline.json`
  allows. Use a token instead. If a raw value is right, run
  `npm run patterns:accept` and say why in the pull request

It also lists the components that have no pattern page yet. That never fails.

## Contact page photos

The postcards above the form read `data/life.toml`. Put pictures in
`static/images/life/` and edit the entries there; the file explains each field.
While it says `draft = true`, only `npm run dev` shows them.

## Portfolio WebMCP tools

Home, About, Contact, Résumé and Work pages register five read-only tools in
supporting browsers. The first invocation loads a same-origin JSON file.
No agent input goes to the server. Keep the field list in
`layouts/partials/portfolio-data.html` limited to public résumé and project data.
Add optional industry keywords in the project’s `topics` front matter.

After changing the résumé, projects or tools, build and run `npm test`.

For a browser check, serve public/ on localhost with WebMCP enabled.
Inspect get_profile, get_experience and get_contact_info with empty arguments.
Call search_projects with `{"query":"banking"}`, then get_case_study with
`{"slug":"cobank-ds"}`. Check that the page stays put and the Network panel
shows no requests containing query text. With WebMCP disabled, neither
the tool module nor its catalog should load.

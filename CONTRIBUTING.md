# Contributing

## Releases and versioning

Versions follow [semver](https://semver.org) and are cut automatically by
[release-please](https://github.com/googleapis/release-please) from
[Conventional Commits](https://www.conventionalcommits.org).

Flow: branch → PR with a conventional title → squash merge → release-please
updates its release PR → merge the release PR to publish the version.

| PR title / commit | Release |
|---|---|
| `fix: …` | patch (6.0.0 → 6.0.1) |
| `feat: …` | minor (6.0.0 → 6.1.0) |
| `feat!: …` or a `BREAKING CHANGE:` footer | major (6.0.0 → 7.0.0), for a full redesign |
| `docs` `style` `refactor` `perf` `test` `build` `ci` `chore` | none on its own |

Suggested scopes: `home`, `work`, `clients`, `resume`, `versions`, `theme`,
`footer`, `content`.

What a release updates, without hand edits:

- `package.json`, `.release-please-manifest.json`, `CHANGELOG.md`
- `config.toml` `params.versionTag`, the version shown in the footer
- `data/versions.toml`, a new entry on `/versions/` whose summary comes from
  the first three changelog items (edit the summary on the release PR's
  branch, or in a later PR, if you want different wording)
- `public/`, rebuilt with Hugo 0.127.0 (`hugo --minify`), since Netlify
  publishes it as committed

Don't edit versions or `CHANGELOG.md` by hand; release-please owns them.

## Building locally

Hugo extended 0.127.0 (0.128+ removed `resources.ToCSS`):

```sh
npm ci
hugo --minify   # writes public/, commit it with your change
```

# Commit validation — 2026-12-10

Reviewed the saved Accord360 UI checkout's pending 0.5.0 changes: canonical
registry additions, custom compositions, public exports, scoped appearance,
internationalization, date formatting, native language selection, stories,
tests, dependency changes and documentation. The starting commit was
`5c3bde01b7893e7e9f52a647319cd73fa379ba21` on `main`.

## Required package checks

- `pnpm typecheck` — passed.
- `pnpm test` — 53 tests passed in seven files.
- `pnpm check:stories` — 211 canonical component story files verified.
- `pnpm build:storybook` — passed. Vite reported dependency-level `use client`
  bundling warnings; the library build preserves its module directives.
- `pnpm verify:package` — passed with network access for isolated dependency
  downloads. Clean pnpm and npm consumers passed strict declaration checks,
  SSR, named exports, compatibility form/table entries, native language/secret
  entries, formatting helpers, CSS resolution and offline reinstalls. MIT
  LICENSE, upstream notices and both consumer guides are in the archive.
- `git diff --check` — passed.

The first package verification attempt could not resolve npm's registry in the
restricted environment and was stopped; the network-enabled rerun completed.
npm emitted environment-configuration deprecation warnings without failures.

## Browser checks

- `node scripts/check-language-switcher.mjs` — passed keyboard selection,
  controlled updates, narrow containers, one chevron, RTL placement, dark mode
  and form submission with JavaScript disabled.
- `STORYBOOK_URL=http://127.0.0.1:6017 node scripts/check-storybook.mjs` — passed:
  311 stories rendered without page errors; representative keyboard/focus return,
  clipboard, password visibility, async saving, eight mode/palette combinations,
  mobile, reduced-motion and WCAG A/AA checks succeeded. Pseudolocalized RTL,
  three browser IANA zones, date rollover, DST and unavailable-zone fallback
  also passed. These automated checks do not establish full product accessibility.

Both checks used Chromium and local test servers with the necessary execution
permissions. No external product journey or Auth360 application build was run.

## Artifact and consumer boundary

`artifacts/accord360-ui-0.5.0.tgz` SHA-256:

```text
c37f85907c685e53b596e761371aa171a94b9f35717e1164b1440bb8a9f5577b
```

This exactly matches Auth360's existing `vendor/accord360-ui-0.5.0.tgz` and its
vendor provenance document. Auth360's localization package already imports the
shared language selector and CSS; the broader component adoption remains a
separate review. No Auth360 files were edited.

## Commit scope

All 210 initially changed/untracked project files were reviewed as part of the
0.5.0 feature set. A scan of those files found no private-key, GitHub-token,
AWS-access-key or OpenAI-key patterns. This is a limited pattern scan, not a
guarantee that arbitrary sensitive data cannot exist.

Ignored output stays local: `node_modules/`, `dist/`, `storybook-static/`,
`artifacts/*.tgz`, `.playwright-mcp/` and macOS `.DS_Store` files. These are
dependencies, generated distribution/browser output or machine metadata; they
are not source changes. No intended source file was excluded. No push,
publication, release creation or publishing configuration was performed.

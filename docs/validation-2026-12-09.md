# Validation — 2026-12-09

## Library and Storybook

- `pnpm typecheck` — passed, including stories and examples.
- `pnpm test` — 49 tests passed across six files.
- `pnpm check:stories` — 210 canonical component story files verified.
- `pnpm build:storybook` — production Storybook built successfully.
- `pnpm check:storybook:browser` — 305 stories rendered without page errors;
  representative keyboard/focus, clipboard, native password, async submission,
  eight mode/palette combinations, mobile/reduced motion and WCAG A/AA checks
  passed. Desktop, dark, mobile and pseudolocalized RTL screenshots were inspected.
- `git diff --check` — passed.

## Internationalization

English fallback, partial/scoped catalog overrides, interpolation, explicit prop
priority, custom palette labels, native server labels, locale-sensitive number
formatting, localized dialog/account/pagination labels and RTL appearance
keyboard behavior passed. Browser checks verified pseudolocalized copy,
German formatting and scoped portal direction. A separate mobile browser check
verified an Arabic-direction sidebar opens at the right edge and retains `dir`
and `lang` on its sheet. These fixtures are not production translations.

## Browser time zones

Unit checks cover explicit-zone instant formatting, Kolkata/Los Angeles calendar
rollover, Los Angeles spring DST gaps and repeated fall hours, calendar-only date
preservation, invalid dates, stable server placeholders, hydration without
recoverable errors, and recovery when a browser zone becomes available.

Actual Chromium contexts using `America/Los_Angeles`, `Asia/Kolkata` and
`Europe/Berlin` passed the timestamp and calendar-date checks. The Los Angeles
context also checked both DST boundaries. An unavailable-zone context retained
the placeholder. No geolocation, server default-zone fallback, or stored/API
value mutation is involved.

## Local distribution and consumer boundary

`pnpm verify:package` passed clean pnpm and npm installs, strict TypeScript
consumer checks, SSR/named exports, compatibility form/table subpaths, native
secret/catalog/formatting entries, CSS resolution and offline reinstall checks.
The versioned local artifact includes MIT LICENSE, upstream attribution and both
consumer guides. Nothing was published or pushed.

The saved Accord360 UI checkout and this worktree started at
`5c3bde01b7893e7e9f52a647319cd73fa379ba21`. Auth360's live working source was read
as the inventory reference; its existing concurrent edits were not modified.

## Adoption boundary

No Auth360 import was changed and no full Auth360 application build, backend
journey, live provider flow or deployment is claimed. Review the gallery first;
application adoption, native CSP integration and full product journey validation
remain a separate decision. Routes, authorization, feature data, provisioning,
allowances, cookie compatibility and provider artwork stay in Auth360.

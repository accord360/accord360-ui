# Release tooling validation — 2026-12-10

Implemented locally from the GitHub Packages plan. No package publication,
GitHub Release, push, Auth360 migration or secret modification was performed.
The package remains `@accord360/ui@0.5.0`; public exports, runtime dependencies,
peer requirements and the consumer Node engine are unchanged.

## Package and browser checks

- `pnpm install --frozen-lockfile --ignore-scripts --offline` — passed.
- `pnpm typecheck` — passed.
- `pnpm test` — 58 tests passed across eight files. Release tests cover invalid
  version/tag/prerelease combinations, wrong tag commits, main ancestry, missing
  exports/licenses, unexpected archive files, altered bytes, manifest/source
  mismatches, and registry authentication/network/response failures.
- `pnpm check:stories` — 211 canonical story files verified.
- `pnpm build:storybook` — passed, with dependency `use client` bundling warnings.
- `pnpm verify:package` — passed clean pnpm/npm consumers, declarations, SSR,
  exports, CSS, offline reinstalls and license/guide contents. Network access was
  used for clean dependency downloads. npm emitted environment-config warnings.
- Both browser scripts — passed all 311 Storybook stories and representative
  keyboard/focus, clipboard, password, async-save, palette/mode, mobile,
  reduced-motion, WCAG A/AA, RTL, time-zone and no-JavaScript language checks.

## Workflow and archive checks

- Official `actionlint` v1.7.12, downloaded with its archive checksum verified,
  passed both workflows. ShellCheck was not enabled in this local validation.
- `npm publish ./artifacts/accord360-ui-0.5.0.tgz --dry-run --ignore-scripts
  --registry=https://npm.pkg.github.com` — passed; npm explicitly reported a dry
  run and did not send the package. The rehearsal caught and corrected npm's
  interpretation of an archive path lacking the leading `./` as a Git source.
- Manifest recording inspected all 143 packed files and all export targets.
  A temporary Git repository rehearsed the actual archive's record/verify
  handoff, tag/main checks and GitHub step outputs without registry publication.
- The current locally generated archive SHA-256 is
  `63ece3076d7d75e8d8f68cfa50232ec6f6dddef69bc11ec75bc9e159b278468d`.
  Its metadata/README differ from the earlier consumer artifact. It was not
  copied to Auth360; historical checksums and vendor provenance stay intact.
- `git diff --check` — passed for tracked edits; added text files were also
  checked for trailing whitespace and extra blank lines at EOF.

## Changesets checks

- Installed exact `@changesets/cli@3.1.0` as a development dependency and
  initialized the CLI's config, with no automatic commits or GitHub integration.
- `pnpm changeset:status` — passed, with no package bumps pending. An empty
  tooling changeset records this setup without bumping the current version.
- In a temporary repository, the installed CLI applied a patch changeset to
  a copy, generated `0.5.1` and its CHANGELOG.md, then passed prepared-release
  status against `origin/main`. The real package.json stayed byte-for-byte
  unchanged by that rehearsal.
- A committed empty changeset also passed the workflow's
  `status --since=origin/main` comparison in a temporary repository. This form
  examines committed changeset paths, so it does not see this checkout's new
  changeset until committed; the ordinary local status command does see it.

## GitHub-only validation remaining

After these changes are reviewed and merged, verify organization Actions/package
creation policy, allowed pinned Actions, repository linkage and permissions of
any existing package, package visibility and first-version availability. A real
release must confirm the built-in GITHUB_TOKEN can publish and that the registry
integrity and registry-backed pnpm/npm consumer checks succeed. Those steps
cannot be claimed from local dry runs. The post-publication registry mode is
implemented but was not run against a real published version.

The workflows use the built-in GITHUB_TOKEN; `GH_PACKAGE_READ_WRITE` was neither
referenced nor inspected. No personal package write token is needed. Local
registry reads/installations require a classic read:packages token supplied
outside the repository. Generated builds, tarballs and local test logs stay
ignored. The existing planning and validation notes remain as historical records.

## Clean-checkout CI follow-up

The first live main run ([48544865513](https://github.com/accord360/accord360-ui/actions/runs/48544865513))
failed at `pnpm typecheck`: `examples/console.tsx` could not resolve the package's
self-reference because its exported declarations live in generated `dist`.
The earlier local checks had existing build output and missed this prerequisite.

A fresh temporary clone of `7c4776377c3097cf12e44663c9da5d36a83c5f6e`, with a
new frozen dependency install and no `dist`, reproduced the exact TS2307 error.
`pnpm typecheck` now builds the package before both existing TypeScript checks,
so the standalone entry point and CI share the required ordering. Public exports,
component behavior and version are unchanged; an empty tooling changeset records
the correction.

Starting without build artifacts, the repaired sequence passed typecheck,
all 58 tests, 211 canonical stories, Storybook build, clean pnpm/npm package
verification, the non-publishing npm dry run and archive manifest recording.
Both Chromium checks passed all 311 stories and their interaction/accessibility,
locale/time-zone and no-JavaScript language scenarios. Workflow lint and diff
checks also passed. No release/tag/package operation was performed by these
local checks; the repaired main run is verified separately after pushing.

The next live run ([48551223983](https://github.com/accord360/accord360-ui/actions/runs/48551223983))
passed typecheck and every package/Storybook gate, including the broad browser
suite. It exposed a second portability issue in the focused language check:
screenshot paths assumed macOS's `/private/tmp`, which is absent on the Linux
runner. All three paths now use `join(tmpdir(), ...)`, matching the broad browser
script. The focused browser check passed with `TMPDIR` set to a new directory,
and both expected screenshots were verified there. Script syntax, workflow lint
and diff checks passed; no other machine-specific paths remain in the scripts.

## Authorized v0.5.0 publication and tag/manual workflow follow-up

Following explicit conditional publication authorization, an isolated temporary
branch ran a read-only diagnostic using the newly available organization secret.
The credentialed step had no checkout, dependencies or third-party Actions and
sent only GET requests to GitHub's API and `npm.pkg.github.com`, without logging
the credential. It verified an organization-owner identity with package-read
scope, enumerated the organization packages and confirmed the version absent.
See [the preflight](https://github.com/accord360/accord360-ui/actions/runs/48558160093).

The existing draft was then published at its unchanged approved commit
`56d1c7ba26ac73b161331894f674b3298611615a`. The
[publication workflow](https://github.com/accord360/accord360-ui/actions/runs/48558334714)
passed validation, publication to GitHub Packages, registry integrity and fresh
pnpm/npm consumer verification. A second
[independent read-only check](https://github.com/accord360/accord360-ui/actions/runs/48559290708)
confirmed `@accord360/ui@0.5.0` present in `npm.pkg.github.com` with private
visibility and the matching reported SHA-512 archive integrity. No npmjs.com
publication, alternate version, tag move or consumer migration was performed.

The subsequent workflow update supports manual runs for existing version tags,
new version-tag pushes and the legacy Release-published event. Candidate checkout
and provenance come from GitHub's peeled tag commit, independently of a dispatch
branch SHA. Tests cover lightweight/annotated tags, no-Release manual/tag routes,
missing/invalid tags, moved event refs, main ancestry, package/version mismatch,
legacy draft/Release metadata, prerelease classification and absent/identical/
conflicting registry archives. Local typecheck, all 63 tests, Changesets status,
211 canonical stories and Storybook build passed. Workflow syntax/expression
lint and an actual read-only resolution of `v0.5.0` also passed. No manual
publication dispatch or test tag was used to validate the workflow change.

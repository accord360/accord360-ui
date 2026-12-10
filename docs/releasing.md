# Maintaining and releasing @accord360/ui

Changesets prepares versions and CHANGELOG.md. Publish to GitHub Packages by
pushing a new version tag or manually running the publishing workflow for an
existing tag. Neither path requires a GitHub Release. Every path validates the
exact tagged commit, which must already be reachable from `main`, and publishes
the tested archive. The Release-published trigger remains available for existing
maintainer workflows; saving a draft alone does not publish a package.

## Record and prepare changes

Use Node 24 and the package.json-pinned pnpm version (`10.33.0`). Changesets
`3.1.0` is a development dependency; it does not become a runtime dependency.

1. For a public package change, run `pnpm changeset`, select `@accord360/ui`,
   choose patch/minor/major and write a consumer-facing summary. Commit that
   changeset with the implementation. For this 0.x package, compatible fixes use
   patch and deliberate compatibility changes use minor. Review the selected
   bump instead of assuming all new APIs are compatible. Tooling/docs-only
   changes can use `pnpm changeset --empty`.
2. Inspect the plan with `pnpm changeset:status`. CI uses
   `pnpm changeset:status --since=origin/main` so detached checkouts work.
3. When preparing a release, run:

   ```sh
   pnpm version:packages
   pnpm install --lockfile-only
   ```

   Review package.json, CHANGELOG.md, the lockfile and consumed changeset files.
   Refresh version references in the README/consumer guides where applicable;
   historical validation records keep their original versions and checksums.
   Run the package checks and merge the prepared release commit through normal
   review. The changelog is included in future archives once generated.

The configuration disables automatic commits and GitHub changelog integration.
No Changesets GitHub App or release/publish action is installed. Its default
`access: restricted` is unused here; GitHub package visibility is managed in
package settings. Do not use `changeset publish` or `changeset git-tag` for this
repository. Publication stays in the GitHub Actions workflow described below.
[Changesets versioning documentation](https://changesets.dev/guide/versioning-and-publishing),
[configuration documentation](https://changesets.dev/guide/config).

## Publish a new version tag

After the prepared version/changelog commit is reviewed, merged into `main` and
passes CI, use a clean checkout of that approved commit. Fetch `origin/main` and
tags, confirm the version is unused, and create a new tag only once:

```sh
VERSION="$(node -p 'JSON.parse(require("fs").readFileSync("package.json", "utf8")).version')"
RELEASE_COMMIT="$(git rev-parse HEAD)"
git merge-base --is-ancestor "$RELEASE_COMMIT" origin/main
git tag -a "v${VERSION}" "$RELEASE_COMMIT" -m "@accord360/ui ${VERSION}"
git push origin "refs/tags/v${VERSION}"
```

Pushing a new matching `v` tag starts **Publish shared UI to GitHub Packages**.
The filter accepts version-shaped tags; authoritative tag/package validation
then requires valid SemVer without build metadata. Existing-tag updates, forced
updates and deleted-tag events do not publish. Never move/recreate a published
tag or reuse a version for different bytes. These are maintainer instructions;
no test tag is needed to validate workflow changes.

## Manually publish an existing version tag

In Actions, select **Publish shared UI to GitHub Packages**, choose **Run
workflow**, select `main` for the workflow definition, and enter the required
`release_tag`, such as `v0.5.1`. The equivalent CLI command is:

```sh
gh workflow run publish.yml --repo accord360/accord360-ui --ref main \
  -f release_tag="v0.5.1"
```

Choose an actual existing approved tag; this command can publish a package and
is not a harmless test. The dispatch branch selects only the workflow/tooling.
GitHub's tag ref (including annotated-tag peeling) selects the candidate's code,
package version, validation checkout, archive and source provenance. A missing
tag, package/tag mismatch, invalid SemVer or commit outside `main` stops the run.
No GitHub Release needs to exist. SemVer prereleases use the `next` npm tag;
stable versions use `latest`.

Manual, tag-push and compatible Release-published events use the same per-tag
concurrency lock. If a package version already has exactly the verified archive's
integrity, uploading is skipped and registry/consumer checks run again. Different
bytes at an existing version fail without any overwrite. The workflow never
creates or modifies a tag, version, Release or package visibility.
[GitHub CLI manual workflow reference](https://cli.github.com/manual/gh_workflow_run).

## Optional: draft, review and publish a GitHub Release

Use a clean checkout of the approved merged release commit, with its matching
version and changelog. The commands below are a maintainer recipe. GitHub CLI
needs normal repository Release
management permission; it does not need a personal package-write token.

1. Fetch `origin/main` and tags. Confirm the selected full commit SHA is reachable
   from `origin/main` and CI is green. For a new version, confirm it is unused in
   GitHub Packages. If adding release notes for an already published tag, verify
   its existing archive matches the approved version; the workflow skips an
   identical upload. A local version check requires a classic `read:packages`
   token configured below. Never reuse a version for different bytes.
2. Put the new version's reviewed changelog section in a notes file outside the
   package checkout, for example `/tmp/accord360-release-notes.md`. From the
   checkout of that approved commit, draft the release:

   ```sh
   VERSION="$(node -p 'JSON.parse(require("fs").readFileSync("package.json", "utf8")).version')"
   RELEASE_COMMIT="$(git rev-parse HEAD)"
   git merge-base --is-ancestor "$RELEASE_COMMIT" origin/main
   gh release create "v${VERSION}" --repo accord360/accord360-ui \
     --target "$RELEASE_COMMIT" --draft --title "@accord360/ui ${VERSION}" \
     --notes-file /tmp/accord360-release-notes.md
   ```

   `--target` selects the full commit for a new tag. If the remote tag already
   exists, verify its peeled commit separately: `--target` does not move an
   existing tag. Alternatively use `--verify-tag` when drafting from an already
   verified remote tag. Do not repoint an existing release tag.
3. Review the draft in GitHub, including its notes, exact tag/commit and prerelease
   setting. The GitHub UI's **Draft a new release** flow is equivalent: choose
   `v<version>` and the approved commit, then save a draft.
4. Only after review, publish the draft using GitHub's **Publish release** button
   or the following command. This is the action that starts package publishing:

   ```sh
   gh release edit "v${VERSION}" --repo accord360/accord360-ui --draft=false
   ```

5. Monitor **Publish shared UI to GitHub Packages** in Actions. A published GitHub
   Release alone does not prove its package succeeded. Require both the
   validation job and publication/integrity/consumer checks to finish green.

For prereleases, enter Changesets prerelease mode with `pnpm changeset pre enter rc`
before preparing versions, and review its `pre.json` together with the generated
version. Add `--prerelease` to draft creation for versions such as `0.5.1-rc.0`.
The workflow rejects a stable-version/prerelease-flag mismatch. Prerelease
packages use `next`; stable versions use `latest`. Use `pnpm changeset pre exit`
when preparing the eventual stable release. Do not use snapshot/build-metadata
versions with this workflow.

CLI flags checked against the official
[release create](https://cli.github.com/manual/gh_release_create) and
[release edit](https://cli.github.com/manual/gh_release_edit) references.

## What Actions validates and publishes

`.github/workflows/ci.yml` runs on pull requests and pushes to `main`, and is
reused by `.github/workflows/publish.yml` for new version-tag pushes, manual
dispatches and `release: published` events. Ordinary branch pushes and pull
requests never publish. All external Actions are pinned to full revisions.
The resolver uses GitHub's API to read the tag and its package.json at the exact
commit, verifies main ancestry and derives prerelease classification from
SemVer. The legacy Release event additionally verifies published Release
metadata and event identity. The workflow never trusts the dispatch branch SHA
or a Release's branch-valued `target_commitish` as the package source commit.

The validation job has only `contents: read`. It checks Changesets status,
typechecks, all tests, canonical stories, production Storybook, clean pnpm/npm
tarball consumers and both Chromium scripts. It rehearses `npm publish` using
`--dry-run --ignore-scripts`, checks every package export target and required
license/guide file, rejects unexpected packed files and records SHA-256, npm
SHA-512 integrity, source commit, version, tag, tool versions and run URL.

The archive, manifest and checksum file are retained as an Actions artifact for
30 days. The publishing job downloads the exact artifact ID produced by its
validation job, rechecks the release tag, source commit, `origin/main` ancestry
and archive contents/checksums. An absent version is published; an identical
existing archive skips upload; conflicting existing bytes stop the run. It
publishes the `.tgz` directly with lifecycle scripts disabled, so it does not
rebuild. Publication is serialized per tag. The registry integrity must match,
and clean pnpm/npm consumers repeat declaration, export, SSR, CSS and offline
reinstall checks against the exact registry version.

Only this publishing job has `packages: write`, alongside `contents: read`.
Registry authentication is supplied through `NODE_AUTH_TOKEN` from the built-in
`secrets.GITHUB_TOKEN`, only on the steps that need it. No personal write token,
`contents: write`, Changesets App or automatic release-creation permission is
needed. The existing `GH_PACKAGE_READ_WRITE` secret is not referenced or managed
by the permanent publishing workflows. It may be used separately for an
explicitly authorized, isolated read-only package-access diagnostic.
[GitHub publishing guidance](https://docs.github.com/en/actions/tutorials/publish-packages/publish-nodejs-packages).

## Registry configuration and remaining GitHub setup

The project `.npmrc` routes only `@accord360` to `https://npm.pkg.github.com`.
Other dependencies continue using the normal npm registry. package.json records
the source repository and fixes the publishing registry. Package name, public
exports, runtime behavior and consumer Node requirement remain unchanged.

For local installs or version checks, supply a personal access token (classic)
with `read:packages` in your per-user npm configuration. For example, outside
the repository, `~/.npmrc` can reference a securely supplied environment value:

```ini
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

Then `npm view @accord360/ui@<version> version --registry=https://npm.pkg.github.com`
can check a specific version. A 404 can also mask inaccessible packages; verify
permissions before interpreting it as an unused version. Never add a token to
the project `.npmrc` or commit it. Public GitHub npm packages also require
authentication to install.
[GitHub npm registry authentication](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry).

Before the first real release, get the workflow/configuration changes merged,
ensure Actions and the pinned Actions are allowed, and confirm the organization
permits package creation. An existing `@accord360/ui` package must be connected
to this repository and grant its workflow write access. Choose package visibility
explicitly in GitHub; public source does not automatically select public package
visibility. Auth360 adoption and any package-read grants for other repositories
remain separate work.

GitHub Releases holds notes and optional downloadable assets; GitHub Packages
serves the installable npm package. These workflows retain the tested archive
in Actions and do not automatically attach assets to a Release.

## Failures and recovery

If validation fails, publication does not start. Fix source/preparation in a
new reviewed commit; do not move a published tag. If publication or a later
registry check fails, inspect the registry version and Actions artifact manifest
before retrying. A manual rerun for the original tag repeats full validation;
if the exact archive is already published it skips upload and repeats registry
and consumer verification. If bytes differ, prepare a new version rather than
overwriting/deleting an existing version. Consumers can return to their previous
exact dependency and lockfile.

The original local tarball workflow (`pnpm verify:package`, `pnpm pack:release`)
still works. Metadata or changelog edits change archive checksums even when the
version is unchanged locally; do not replace Auth360's existing verified vendor
archive or its provenance as part of this release-tooling change.

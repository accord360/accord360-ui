# Changesets

Run `pnpm changeset` when changing the public package, select `@accord360/ui`,
choose the bump type and write a consumer-facing summary. Commit the generated
file with the change. For tooling/docs-only changes with no release impact,
use `pnpm changeset --empty` instead.

`pnpm changeset:status` checks the pending release plan. `pnpm version:packages`
applies it to package.json and CHANGELOG.md and consumes the changeset files.
Refresh the lockfile with `pnpm install --lockfile-only` and review those changes
before committing. Neither command publishes or creates a GitHub Release.

The CLI is development-only; use Node 24 and the pinned pnpm version. Automatic
commits and GitHub changelog integration are disabled. The default `restricted`
access setting is unused by our publication path and does not select GitHub
package visibility. There is no Changesets GitHub App or publish action.

Use the [maintainer release recipe](../docs/releasing.md) to draft, review and
publish a GitHub Release. Do not run `changeset publish` or `changeset git-tag`;
the Release workflow owns publication of the tested archive.

Official guidance: [Changesets](https://changesets.dev/guide/versioning-and-publishing).

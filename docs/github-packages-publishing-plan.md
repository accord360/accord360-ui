# GitHub Packages publishing plan

Prepared 2026-12-10. This is a proposal only. It adds no publishing workflow,
registry configuration or consumer migration.

Implementation update (2026-12-10): local workflow, package metadata and scope
routing changes now implement the Shared UI portion of this proposal, with
Changesets for version/changelog preparation. See [the maintainer release
recipe](releasing.md). The verified starting point below is historical context;
no push, live workflow run, Release creation, publication or consumer migration
has been performed as part of this setup.

## Verified starting point

- GitHub repository: [accord360/accord360-ui](https://github.com/accord360/accord360-ui),
  public, default branch `main`. Read-only GitHub API checks found no Actions
  workflows, tags or releases. The saved checkout is also on `main`.
- One distributable package: `@accord360/ui`, version `0.5.0`, ESM, Node >=20,
  pnpm pinned to `10.33.0`. React and React DOM are peers supporting 18.2 or 19.
  Storybook is a review application, not another publishable package.
- Public entries: root, `/form`, `/table`, `/theme.css`, `/package.json`,
  `/language-switcher`, `/secret-input`, `/i18n`, `/messages`, `/date-format`.
  Form/table exports target the canonical compiled modules. Preserve all entries
  and declaration targets when changing delivery.
- `prepack` builds `dist`; `pack:release` creates the versioned local archive;
  `verify:package` tests clean consumers. The package allowlist contains `dist`,
  README, MIT LICENSE, upstream notices and two consumer guides. It excludes
  Storybook, tests, dependencies and local runtime files.
- There is currently no `repository` or `publishConfig` field and no project
  `.npmrc` or `.github` directory. A bare publish is therefore unsuitable for
  the proposed registry.
- Auth360's `packages/auth360-ui-localization/package.json` currently depends on
  `file:../../vendor/accord360-ui-0.5.0.tgz`; its root pnpm lockfile pins the
  archive integrity. `apps/auth360-ui/Dockerfile` and
  `apps/customer-identity-ui/Dockerfile` copy the archive before
  `vp install --frozen-lockfile`. The wrapper imports the server-safe language
  selector and shared CSS; this does not imply broader component adoption.
- The current GitHub credential cannot list organization packages: GitHub
  returned HTTP 403 requiring `read:packages`. Existing package versions,
  organization package policy, package access grants and name availability
  remain unverified. Do not assume `0.5.0` is unused in the registry.

## Proposed registry and ownership

Keep the package name `@accord360/ui`; use GitHub Packages' npm endpoint
`https://npm.pkg.github.com`. In a separately authorized implementation, add
repository metadata pointing to `https://github.com/accord360/accord360-ui.git`
and pin `publishConfig.registry` to that endpoint. Configure only the
`@accord360` scope for GitHub Packages so ordinary dependencies continue using
the npm registry. GitHub requires scoped npm names and authenticated package
operations; local installation uses a personal access token (classic) with
`read:packages`, stored outside the repository. Never commit its value.
[GitHub npm registry documentation](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry)

Recommended visibility is public to match the source repository, subject to
the owner's decision and organization policy. Package visibility is a separate
setting; a public repository does not establish public package visibility.
Public npm packages on GitHub still require authentication to install. Verify
inheritance settings and explicitly grant Auth360's repository read access
under the package's **Manage Actions access** before testing its workflow token.
[Access and visibility documentation](https://docs.github.com/en/packages/learn-github-packages/configuring-a-packages-access-control-and-visibility)

## Versioning and release trigger

1. Before choosing the first release, inspect existing package versions with an
   authorized read credential. Use `0.5.0` only if available and its contents are
   the intended reviewed release. Otherwise use a fresh patch version, update
   version references and regenerate the archive. Treat released versions as
   immutable; fixes get a new version rather than a replacement archive.
2. During the 0.x series, use patch releases for compatible fixes and minor
   releases for deliberate compatibility changes. Record any behavioral change,
   native script/CSP integration change or export change in release notes.
   Consider `0.5.1-rc.1` on a `next` distribution tag for migration rehearsal.
3. Add CI on pull requests and changes to `main`. Propose one publishing trigger:
   GitHub Release `published`, using a `v<package-version>` tag on an approved
   commit reachable from `main`. Verify exact tag/package version agreement.
   Do not also publish on every push or tag event. Prereleases use `next`;
   stable versions use `latest`. Serialize publishing to avoid duplicate runs.

GitHub documents publishing through a release event with `GITHUB_TOKEN` and
job permissions `contents: read` and `packages: write`. Keep package write
permission confined to the publishing job and use `NODE_AUTH_TOKEN` for its
registry authentication. The validation job needs no publishing credential.
[GitHub Node publishing workflow documentation](https://docs.github.com/en/actions/tutorials/publish-packages/publish-nodejs-packages)

## Proposed release pipeline

Use a supported Node version compatible with the package, initially Node 24,
and the package's exact pnpm version. Pin reviewed Actions revisions.

1. Check out the release commit and install with `pnpm install --frozen-lockfile`.
2. Run `pnpm typecheck`, `pnpm test`, `pnpm check:stories`,
   `pnpm build:storybook` and `pnpm verify:package`. Install Chromium, serve the
   static Storybook locally and run both browser scripts. Fail the release on
   any failed gate. The package verifier needs npm network access for its fresh
   pnpm/npm consumers; its later reinstall checks are offline.
3. Inspect the packed file list, license/notices, export targets and declarations.
   Record the source commit, tag, tool versions, SHA-256 and package integrity
   with the validation results. Retain the exact tested archive as a workflow
   artifact so publication consumes those bytes rather than rebuilding them.
4. In the authorized publishing job, authenticate to GitHub Packages and publish
   that verified archive to the explicit registry with the selected distribution
   tag. Then install the exact registry version in a fresh consumer and repeat
   the export/declaration/SSR/CSS smoke checks.
5. If publication fails, inspect registry state before retrying. If the version
   exists, verify its integrity; do not blindly republish. For a bad release,
   move consumers back to the previous exact version and ship a new patch.

GitHub Releases provides tag-based notes and downloadable assets. It is
distinct from the package registry used for dependency resolution. Optionally
attach the tested `.tgz`, checksum and validation report to the Release; the
automatic source archive is not the compiled npm package. Asset attachment
would require a separate `contents: write` job or manual upload.
[GitHub Releases documentation](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases)

## Auth360 adoption after publication

Perform this as a separate Auth360 change; nothing here modifies its checkout.

1. Replace the localization package's file dependency with an exact published
   version, then refresh its root pnpm lockfile using Auth360's existing toolchain.
   Keep the existing language-selector/CSS imports and host-owned translation,
   preference, cookie and authorization behavior.
2. Add scope-only registry routing to the installation environment. Local
   developers use read-only package credentials. GitHub Actions can use its
   repository `GITHUB_TOKEN` with `packages: read` after the package grants the
   Auth360 repository access. Deployments outside Actions need a separately
   managed read credential.
3. Update both UI Dockerfiles: remove the now-unused archive COPY and provide
   authenticated registry configuration at the frozen install step through a
   BuildKit secret mount. Copy the non-secret scope configuration if needed.
   Keep credentials out of Docker arguments, layers, source and final images.
4. Run both maintained UI typechecks/tests, both production UI/Docker builds,
   and the existing language preference, SSR/native CSP, no-JavaScript and
   production-browser checks. Test a clean install without any sibling checkout
   or vendored tarball and confirm authentication works in CI and image builds.
5. Retain the known-good vendored artifact through migration validation. Once
   the registry path works everywhere, remove unused archive/provenance files
   in that consumer change. Roll back using the prior dependency and lockfile
   if needed. Relay360's npm-based consumption needs a separate equivalent
   migration; existing compatibility props and entries must remain intact.

## Decisions before implementation

Confirm public/private package visibility, organization package creation
policy, the available first version, and who authorizes Releases. Verify
package permissions and Auth360's repository identity with a suitably scoped
credential. Then authorize adding the proposed metadata, CI and publishing
workflow in a separate change. Pushing commits, creating a release and actual
publication each remain outside this plan-only request.

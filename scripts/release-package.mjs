import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';
import { appendFileSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const registry = 'https://npm.pkg.github.com';
const repository = 'https://github.com/accord360/accord360-ui.git';
// SemVer identifiers with no leading zeroes in numeric prerelease identifiers.
const identifier = '(?:0|[1-9][0-9]*|[0-9]*[a-zA-Z-][0-9a-zA-Z-]*)';
const semver = new RegExp(`^(0|[1-9][0-9]*)\\.(0|[1-9][0-9]*)\\.(0|[1-9][0-9]*)(?:-(${identifier}(?:\\.${identifier})*))?$`);
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();

export function packageInfo(pkg) {
  assert.equal(pkg.name, '@accord360/ui', 'Unexpected package name');
  assert.ok(semver.test(pkg.version), 'Use a SemVer version without build metadata');
  assert.equal(pkg.repository?.url, repository, 'Unexpected source repository');
  assert.equal(pkg.publishConfig?.registry, registry, 'Unexpected publishing registry');
  return { version: pkg.version, archive: `artifacts/accord360-ui-${pkg.version}.tgz`, dist_tag: pkg.version.includes('-') ? 'next' : 'latest' };
}

export function releaseInfo(pkg, { tag, prerelease }) {
  const info = packageInfo(pkg);
  assert.equal(tag, `v${info.version}`, 'Release tag must equal v<package.json version>');
  assert.ok(prerelease === 'true' || prerelease === 'false', 'Expected GitHub prerelease flag');
  assert.equal(prerelease === 'true', info.dist_tag === 'next', 'Release prerelease flag must match the package version');
  return info;
}

export function checkRelease(pkg, env = process.env) {
  const info = releaseInfo(pkg, { tag: env.RELEASE_TAG, prerelease: env.RELEASE_PRERELEASE });
  const commit = git('rev-parse', 'HEAD');
  assert.equal(git('rev-parse', `refs/tags/${env.RELEASE_TAG}^{commit}`), commit, 'Checkout must match the release tag');
  execFileSync('git', ['merge-base', '--is-ancestor', commit, 'refs/remotes/origin/main']);
  return info;
}

export function archiveRecord(pkg, archive) {
  const bytes = readFileSync(archive);
  const files = execFileSync('tar', ['-tzf', archive], { encoding: 'utf8' }).trim().split('\n');
  const packed = JSON.parse(execFileSync('tar', ['-xOzf', archive, 'package/package.json'], { encoding: 'utf8' }));
  packageInfo(packed);
  for (const key of ['name', 'version', 'exports', 'repository', 'publishConfig', 'dependencies', 'peerDependencies']) {
    assert.deepEqual(packed[key], pkg[key], `Packed ${key} differs from source`);
  }
  const targets = value => typeof value === 'string' ? [value] : Object.values(value).flatMap(targets);
  for (const target of targets(pkg.exports)) {
    assert.ok(target.startsWith('./') && !target.split('/').includes('..'), 'Invalid export target');
    assert.ok(files.includes(`package/${target.slice(2)}`), `Missing export target: ${target}`);
  }
  for (const required of ['LICENSE', 'THIRD_PARTY_NOTICES.md', 'README.md', 'docs/internationalization.md', 'docs/auth360-component-coverage.md']) {
    assert.ok(files.includes(`package/${required}`), `Missing ${required}`);
  }
  assert.ok(files.every(file => !file.split('/').includes('..') && /^(package\/(dist\/[^\s]+|docs\/(internationalization|auth360-component-coverage)\.md|package\.json|README\.md|CHANGELOG\.md|LICENSE|THIRD_PARTY_NOTICES\.md)|package\/(dist|docs)\/|package\/)$/u.test(file)), 'Unexpected packed file');
  return { sha256: createHash('sha256').update(bytes).digest('hex'), integrity: `sha512-${createHash('sha512').update(bytes).digest('base64')}`, files };
}

export function verifyManifest(pkg, manifest, record, commit, info) {
  assert.equal(manifest.sourceCommit, commit, 'Artifact came from another commit');
  assert.equal(manifest.name, pkg.name);
  for (const key of ['version', 'archive', 'dist_tag']) assert.equal(manifest[key], info[key], `Manifest ${key} mismatch`);
  for (const key of ['sha256', 'integrity', 'files']) assert.deepEqual(manifest[key], record[key], `Archive ${key} mismatch`);
  assert.equal(manifest.releaseTag, `v${info.version}`, 'Artifact was not validated for this release');
}

export function registryIntegrity(version, query = spawnSync) {
  const result = query('npm', ['view', `@accord360/ui@${version}`, 'dist.integrity', '--json', `--registry=${registry}`], { encoding: 'utf8' });
  if (result.error) throw result.error;
  let value;
  try { value = JSON.parse(result.stdout); } catch { throw new Error('Registry response could not be read; check registry access.'); }
  if (result.status === 0 && typeof value === 'string') return value;
  if (result.status !== 0 && value?.error?.code === 'E404') return undefined;
  throw new Error('Registry version check failed; check GitHub Packages permissions and service status.');
}

async function main(command) {
  const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
  const info = packageInfo(pkg);
  if (command === 'check') {
    checkRelease(pkg);
    console.log('Release tag, version, prerelease status and main ancestry passed');
    return;
  }
  if (command === 'record') {
    if (process.env.RELEASE_TAG) checkRelease(pkg);
    const manifest = { name: pkg.name, ...info, sourceCommit: git('rev-parse', 'HEAD'), releaseTag: process.env.RELEASE_TAG || null,
      ...archiveRecord(pkg, info.archive), node: process.version,
      pnpm: execFileSync('pnpm', ['--version'], { encoding: 'utf8' }).trim(),
      runUrl: process.env.GITHUB_RUN_ID ? `https://github.com/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}` : null };
    writeFileSync('artifacts/release-manifest.json', JSON.stringify(manifest, null, 2) + '\n');
    writeFileSync('artifacts/SHA256SUMS', `${manifest.sha256}  ${info.archive.slice('artifacts/'.length)}\n`);
    console.log(`Recorded ${info.archive} (${manifest.sha256})`);
    return;
  }
  if (command === 'verify') {
    checkRelease(pkg);
    verifyManifest(pkg, JSON.parse(readFileSync('artifacts/release-manifest.json', 'utf8')), archiveRecord(pkg, info.archive), git('rev-parse', 'HEAD'), info);
    if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, Object.entries(info).map(([key, value]) => `${key}=${value}\n`).join(''));
    console.log('Downloaded archive, exports, licenses, release metadata and source commit verified');
    return;
  }
  if (command === 'available') {
    checkRelease(pkg);
    assert.equal(registryIntegrity(info.version), undefined, 'Version already exists; verify its integrity before retrying, or release a new version');
    console.log('Registry returned no version; publication will still require package write access');
    return;
  }
  if (command === 'registry') {
    const expected = JSON.parse(readFileSync('artifacts/release-manifest.json', 'utf8')).integrity;
    for (let attempt = 0; attempt < 6; attempt++) {
      const actual = registryIntegrity(info.version);
      if (actual !== undefined) {
        assert.equal(actual, expected, 'Registry archive differs from the tested archive');
        console.log('Published registry integrity matches the verified archive');
        return;
      }
      if (attempt < 5) await new Promise(done => setTimeout(done, 10000));
    }
    throw new Error('Published version is not visible in the registry yet');
  }
  throw new Error('Expected check, record, verify, available or registry');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main(process.argv[2]);

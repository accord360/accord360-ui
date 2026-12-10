// @vitest-environment node
import { afterEach, expect, test } from 'vitest';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { archiveRecord, packageInfo, releaseInfo, registryIntegrity, verifyManifest } from '../scripts/release-package.mjs';

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const temporary = [];
afterEach(() => { for (const dir of temporary.splice(0)) rmSync(dir, { recursive: true, force: true }); });
const temp = () => { const dir = mkdtempSync(join(tmpdir(), 'accord360-release-')); temporary.push(dir); return dir; };

test('release versions and GitHub prerelease flags select the correct distribution tag', () => {
  expect(releaseInfo(pkg, { tag: `v${pkg.version}`, prerelease: 'false' }).dist_tag).toBe('latest');
  const preview = { ...pkg, version: '0.5.1-rc.1' };
  expect(releaseInfo(preview, { tag: 'v0.5.1-rc.1', prerelease: 'true' }).dist_tag).toBe('next');
  for (const [tag, prerelease] of [['v0.4.1', 'false'], [`v${pkg.version}`, 'true'], [`v${pkg.version}`, ''], ['main', 'false']]) {
    expect(() => releaseInfo(pkg, { tag, prerelease })).toThrow();
  }
  expect(() => releaseInfo(preview, { tag: 'v0.5.1-rc.1', prerelease: 'false' })).toThrow();
  for (const version of ['0.5.01', '0.5.1-01', '0.5.1+build.1', '0.5.1\narchive=other', '../other']) {
    expect(() => packageInfo({ ...pkg, version })).toThrow();
  }
  expect(() => packageInfo({ ...pkg, publishConfig: { registry: 'https://registry.npmjs.org' } })).toThrow();
});

test('release checks reject commits outside main and a tag pointing at a different commit', () => {
  const dir = temp();
  const git = (...args) => execFileSync('git', args, { cwd: dir, encoding: 'utf8', stdio: 'pipe' }).trim();
  git('init', '--initial-branch=main');
  git('config', 'user.name', 'Release test');
  git('config', 'user.email', 'release-test@example.invalid');
  writeFileSync(join(dir, 'package.json'), JSON.stringify(pkg));
  git('add', 'package.json');
  git('commit', '-m', 'fixture');
  git('update-ref', 'refs/remotes/origin/main', 'HEAD');
  git('tag', `v${pkg.version}`);
  const run = () => spawnSync(process.execPath, [resolve('scripts/release-package.mjs'), 'check'], {
    cwd: dir, encoding: 'utf8', env: { ...process.env, RELEASE_TAG: `v${pkg.version}`, RELEASE_PRERELEASE: 'false' },
  });
  expect(run().status).toBe(0);
  writeFileSync(join(dir, 'new.txt'), 'new commit');
  git('add', 'new.txt'); git('commit', '-m', 'outside main');
  expect(run().status).not.toBe(0); // The tag still points to the earlier commit.
  git('tag', '--force', `v${pkg.version}`);
  expect(run().status).not.toBe(0); // The tag is now correct, but not reachable from main.
  git('update-ref', 'refs/remotes/origin/main', 'HEAD');
  expect(run().status).toBe(0);
});

test('registry checks distinguish missing versions from authentication, network and malformed responses', () => {
  const query = (status, response) => (...args) => {
    expect(args[0]).toBe('npm');
    expect(args[1]).toContain(`@accord360/ui@${pkg.version}`);
    expect(args[1]).toContain('--registry=https://npm.pkg.github.com');
    return { status, stdout: JSON.stringify(response) };
  };
  expect(registryIntegrity(pkg.version, query(0, 'sha512-tested'))).toBe('sha512-tested');
  expect(registryIntegrity(pkg.version, query(1, { error: { code: 'E404' } }))).toBeUndefined();
  for (const code of ['E401', 'E403', 'ENOTFOUND', 'E500']) {
    expect(() => registryIntegrity(pkg.version, query(1, { error: { code } }))).toThrow(/Registry version check failed/);
  }
  expect(() => registryIntegrity(pkg.version, () => ({ status: 0, stdout: 'not JSON' }))).toThrow(/could not be read/);
  expect(() => registryIntegrity(pkg.version, () => ({ error: new Error('npm unavailable') }))).toThrow('npm unavailable');
});

function fixture() {
  const dir = temp();
  const root = join(dir, 'package');
  mkdirSync(join(root, 'dist'), { recursive: true });
  mkdirSync(join(root, 'docs'));
  const metadata = { ...pkg, exports: { '.': { types: './dist/index.d.ts', import: './dist/index.js' }, './theme.css': './dist/theme.css' } };
  for (const file of ['dist/index.d.ts', 'dist/index.js', 'dist/theme.css', 'LICENSE', 'THIRD_PARTY_NOTICES.md', 'README.md', 'docs/internationalization.md', 'docs/auth360-component-coverage.md']) writeFileSync(join(root, file), 'fixture');
  writeFileSync(join(root, 'package.json'), JSON.stringify(metadata));
  const archive = join(dir, 'fixture.tgz');
  const pack = () => execFileSync('tar', ['-czf', archive, '-C', dir, 'package']);
  pack();
  return { root, metadata, archive, pack };
}

test('archive inspection requires every export target, notices and the expected file allowlist', () => {
  const { root, metadata, archive, pack } = fixture();
  expect(archiveRecord(metadata, archive).integrity).toMatch(/^sha512-/);
  rmSync(join(root, 'dist/index.d.ts')); pack();
  expect(() => archiveRecord(metadata, archive)).toThrow(/Missing export target/);
  writeFileSync(join(root, 'dist/index.d.ts'), 'fixture');
  rmSync(join(root, 'LICENSE')); pack();
  expect(() => archiveRecord(metadata, archive)).toThrow(/Missing LICENSE/);
  writeFileSync(join(root, 'LICENSE'), 'fixture');
  writeFileSync(join(root, '.npmrc'), 'unexpected config'); pack();
  expect(() => archiveRecord(metadata, archive)).toThrow(/Unexpected packed file/);
});

test('downloaded artifacts must match the release source commit, metadata and archive bytes', () => {
  const { root, metadata, archive, pack } = fixture();
  const info = packageInfo(metadata);
  const record = archiveRecord(metadata, archive);
  const manifest = { name: metadata.name, ...info, ...record, sourceCommit: 'reviewed-commit', releaseTag: `v${metadata.version}` };
  expect(() => verifyManifest(metadata, manifest, record, 'reviewed-commit', info)).not.toThrow();
  expect(() => verifyManifest(metadata, manifest, record, 'other-commit', info)).toThrow(/another commit/);
  expect(() => verifyManifest(metadata, { ...manifest, releaseTag: null }, record, 'reviewed-commit', info)).toThrow(/not validated/);
  writeFileSync(join(root, 'dist/index.js'), 'changed bytes'); pack();
  expect(() => verifyManifest(metadata, manifest, archiveRecord(metadata, archive), 'reviewed-commit', info)).toThrow(/mismatch/);
  writeFileSync(join(root, 'package.json'), JSON.stringify({ ...metadata, exports: {} })); pack();
  expect(() => archiveRecord(metadata, archive)).toThrow(/Packed exports differs/);
});

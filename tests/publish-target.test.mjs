// @vitest-environment node
import { expect, test } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolvePublishTarget } from '../scripts/resolve-publish-target.mjs';
import { publicationRequired } from '../scripts/check-publication-state.mjs';

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const otherVersion = pkg.version === '1.0.0' ? '2.0.0' : '1.0.0';
const commit = 'a'.repeat(40);
const main = 'b'.repeat(40);
const annotation = 'c'.repeat(40);
const base = '/repos/accord360/accord360-ui';

function fixture({ version = pkg.version, annotated = false, status = 'ahead', release = {} } = {}) {
  const tag = `v${version}`;
  const calls = [];
  const data = {
    [`${base}/git/ref/tags/${tag}`]: { object: { type: annotated ? 'tag' : 'commit', sha: annotated ? annotation : commit } },
    [`${base}/git/tags/${annotation}`]: { object: { type: 'commit', sha: commit } },
    [`${base}/contents/package.json?ref=${commit}`]: { encoding: 'base64', content: Buffer.from(JSON.stringify({ ...pkg, version })).toString('base64') },
    [`${base}/branches/main`]: { commit: { sha: main } },
    [`${base}/compare/${commit}...${main}`]: { status },
    [`${base}/releases/tags/${tag}`]: { id: 123, tag_name: tag, draft: false, published_at: '2026-12-10T00:00:00Z', prerelease: version.includes('-'), target_commitish: 'main', ...release },
  };
  const get = async path => {
    calls.push(path);
    if (!(path in data)) throw new Error('GitHub HTTP 404');
    return data[path];
  };
  return { tag, data, get, calls };
}

test('manual publication resolves the tag commit rather than the dispatch branch, without requiring a Release', async () => {
  const f = fixture();
  const target = await resolvePublishTarget({ tag: f.tag, event: 'workflow_dispatch', expectedCommit: main }, f.get);
  expect(target).toEqual({ release_tag: f.tag, release_commit: commit, release_prerelease: 'false' });
  expect(f.calls.some(path => path.includes('/releases/'))).toBe(false);
  expect(f.calls).toContain(`${base}/contents/package.json?ref=${commit}`);
});

test('new annotated-tag pushes resolve the peeled commit and derive prerelease classification from SemVer', async () => {
  const f = fixture({ version: '0.5.1-rc.1', annotated: true });
  const target = await resolvePublishTarget({ tag: f.tag, event: 'push', expectedCommit: commit }, f.get);
  expect(target.release_commit).toBe(commit);
  expect(target.release_prerelease).toBe('true');
  expect(f.calls.some(path => path.includes('/releases/'))).toBe(false);
  await expect(resolvePublishTarget({ tag: f.tag, event: 'push', expectedCommit: main }, f.get)).rejects.toThrow(/Tag moved/);
});

test('missing tags, invalid versions, foreign commits and cyclic annotations fail closed', async () => {
  for (const tag of ['', 'main', 'v0.5.0\nrelease_commit=other', 'v0.5.0+build.1', 'v0.5.01']) {
    const f = fixture();
    await expect(resolvePublishTarget({ tag, event: 'workflow_dispatch' }, f.get)).rejects.toThrow();
  }
  for (const status of ['behind', 'diverged']) {
    const f = fixture({ status });
    await expect(resolvePublishTarget({ tag: f.tag, event: 'workflow_dispatch' }, f.get)).rejects.toThrow(/reachable from main/);
  }
  const missing = fixture();
  delete missing.data[`${base}/git/ref/tags/${missing.tag}`];
  await expect(resolvePublishTarget({ tag: missing.tag, event: 'workflow_dispatch' }, missing.get)).rejects.toThrow(/404/);
  const cyclic = fixture({ annotated: true });
  cyclic.data[`${base}/git/tags/${annotation}`].object = { type: 'tag', sha: annotation };
  await expect(resolvePublishTarget({ tag: cyclic.tag, event: 'workflow_dispatch' }, cyclic.get)).rejects.toThrow(/cyclic/);
  const mismatch = fixture();
  mismatch.data[`${base}/contents/package.json?ref=${commit}`].content = Buffer.from(JSON.stringify({ ...pkg, version: otherVersion })).toString('base64');
  await expect(resolvePublishTarget({ tag: mismatch.tag, event: 'workflow_dispatch' }, mismatch.get)).rejects.toThrow(/package.json version/);
});

test('legacy release events require matching published metadata and prerelease classification', async () => {
  const good = fixture();
  await expect(resolvePublishTarget({ tag: good.tag, event: 'release', expectedCommit: commit, releaseId: '123' }, good.get)).resolves.toHaveProperty('release_commit', commit);
  for (const release of [{ draft: true }, { published_at: null }, { id: 456 }, { prerelease: true }, { tag_name: `v${otherVersion}` }]) {
    const f = fixture({ release });
    await expect(resolvePublishTarget({ tag: f.tag, event: 'release', expectedCommit: commit, releaseId: '123' }, f.get)).rejects.toThrow();
  }
});

test('publication uploads only an absent version, skips identical bytes and refuses conflicting bytes', () => {
  expect(publicationRequired(undefined, 'sha512-verified')).toBe(true);
  expect(publicationRequired('sha512-verified', 'sha512-verified')).toBe(false);
  expect(() => publicationRequired('sha512-other', 'sha512-verified')).toThrow(/refusing to overwrite/);
  expect(() => publicationRequired(undefined, '')).toThrow(/Missing verified/);
});

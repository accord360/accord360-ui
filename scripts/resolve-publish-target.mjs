import assert from 'node:assert/strict';
import { appendFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { releaseInfo } from './release-package.mjs';

const base = '/repos/accord360/accord360-ui';
const sha = value => typeof value === 'string' && /^[0-9a-f]{40}$/.test(value);

/** Resolve GitHub's actual tag object; a Release's target_commitish may be a branch. */
export async function resolvePublishTarget({ tag, event, expectedCommit = '', releaseId = '' }, get) {
  assert.ok(['workflow_dispatch', 'push', 'release'].includes(event), 'Unsupported publication event');
  assert.ok(typeof tag === 'string' && /^v[0-9]+\.[0-9]+\.[0-9]+(?:-[0-9A-Za-z.-]+)?$/.test(tag), 'An existing SemVer v tag is required');
  let object = (await get(`${base}/git/ref/tags/${encodeURIComponent(tag)}`)).object;
  const visited = new Set();
  while (object?.type === 'tag') {
    assert.ok(sha(object.sha) && !visited.has(object.sha) && visited.size < 10, 'Invalid or cyclic annotated tag');
    visited.add(object.sha);
    object = (await get(`${base}/git/tags/${object.sha}`)).object;
  }
  assert.ok(object?.type === 'commit' && sha(object.sha), 'Tag must resolve to a commit');
  const commit = object.sha;
  if (event !== 'workflow_dispatch') {
    assert.ok(sha(expectedCommit), 'Expected event commit is required');
    assert.equal(commit, expectedCommit, 'Tag moved or differs from the event commit');
  }

  const contents = await get(`${base}/contents/package.json?ref=${commit}`);
  assert.equal(contents.encoding, 'base64', 'Unexpected package metadata encoding');
  const pkg = JSON.parse(Buffer.from(contents.content, 'base64').toString('utf8'));
  const prerelease = pkg.version.includes('-');
  releaseInfo(pkg, { tag, prerelease: String(prerelease) });

  const main = (await get(`${base}/branches/main`)).commit?.sha;
  assert.ok(sha(main), 'Could not resolve main');
  const comparison = await get(`${base}/compare/${commit}...${main}`);
  assert.ok(['ahead', 'identical'].includes(comparison.status), 'Tagged commit must be reachable from main');

  // Compatibility path: a release event must refer to the same published Release.
  // Manual and new-tag events deliberately do not require a GitHub Release.
  if (event === 'release') {
    const release = await get(`${base}/releases/tags/${encodeURIComponent(tag)}`);
    assert.equal(release.tag_name, tag, 'Release tag mismatch');
    assert.equal(release.draft, false, 'Draft releases cannot publish packages');
    assert.ok(release.published_at, 'Release must be published');
    assert.equal(String(release.id), String(releaseId), 'Release event ID mismatch');
    assert.equal(release.prerelease, prerelease, 'Release prerelease flag must match SemVer');
  }
  return { release_tag: tag, release_commit: commit, release_prerelease: String(prerelease) };
}

async function main() {
  assert.equal(process.env.GITHUB_REPOSITORY, 'accord360/accord360-ui', 'Unexpected repository');
  assert.ok(process.env.GITHUB_TOKEN, 'GitHub read token is required');
  const get = async path => {
    const response = await fetch(`https://api.github.com${path}`, {
      redirect: 'error',
      headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}`, Accept: 'application/vnd.github+json' },
    });
    assert.ok(response.ok, `GitHub release/tag lookup failed (HTTP ${response.status})`);
    return response.json();
  };
  const target = await resolvePublishTarget({ tag: process.env.RELEASE_TAG, event: process.env.RELEASE_EVENT,
    expectedCommit: process.env.EXPECTED_COMMIT, releaseId: process.env.EVENT_RELEASE_ID }, get);
  assert.ok(process.env.GITHUB_OUTPUT, 'GitHub output path is required');
  appendFileSync(process.env.GITHUB_OUTPUT, Object.entries(target).map(([key, value]) => `${key}=${value}\n`).join(''));
  console.log(`Resolved ${target.release_tag} to ${target.release_commit}; prerelease=${target.release_prerelease}`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();

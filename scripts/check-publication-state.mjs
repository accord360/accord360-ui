import assert from 'node:assert/strict';
import { appendFileSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export function publicationRequired(existingIntegrity, expectedIntegrity) {
  assert.ok(typeof expectedIntegrity === 'string' && expectedIntegrity.startsWith('sha512-'), 'Missing verified archive integrity');
  if (existingIntegrity === undefined) return true;
  assert.equal(existingIntegrity, expectedIntegrity, 'Version already exists with different bytes; refusing to overwrite or republish');
  return false;
}

async function main() {
  // Load the candidate's guard after checkout, not from the dispatch branch.
  const { checkRelease, registryIntegrity } = await import(pathToFileURL(resolve('scripts/release-package.mjs')).href);
  const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
  checkRelease(pkg);
  const manifest = JSON.parse(readFileSync('artifacts/release-manifest.json', 'utf8'));
  assert.equal(manifest.version, pkg.version, 'Manifest version mismatch');
  const required = publicationRequired(registryIntegrity(pkg.version), manifest.integrity);
  assert.ok(process.env.GITHUB_OUTPUT, 'GitHub output path is required');
  appendFileSync(process.env.GITHUB_OUTPUT, `publish_required=${required}\n`);
  console.log(required ? 'Verified version is absent; publication is required.' : 'Exact verified archive is already published; skipping upload and repeating consumer verification.');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();

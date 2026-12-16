#!/usr/bin/env node
// Validates that the release tag matches the manifest version.
// The check lives here, not in the workflow, per .ai-instructions/core/ci-cd.md.
import { readFileSync } from 'node:fs';

const SEMVER_TAG = /^v\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;

const tag = process.env.TAG ?? '';
const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const version = manifest.version;
const expected = `v${version}`;

if (!tag) {
  console.log('::error::TAG is not set.');
  process.exit(1);
}

if (!SEMVER_TAG.test(tag)) {
  console.log(`::error::Tag ${tag} is not a v<semver> tag.`);
  process.exit(1);
}

if (tag !== expected) {
  console.log(`::error::Tag ${tag} does not match package.json version ${expected}.`);
  process.exit(1);
}

process.exit(0);

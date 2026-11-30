'use strict';
// Fail closed before any build/migration when a checkout omits approved production overlays.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const root = process.cwd();
try {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'scripts/production-preservation-manifest.json'), 'utf8'));
  assert.equal(manifest.schema, 1);
  assert.ok(Object.keys(manifest.files).length >= 40, 'incomplete preservation manifest');
  for (const [file, expected] of Object.entries(manifest.files)) {
    assert.ok(!path.isAbsolute(file) && !file.split('/').includes('..'), 'unsafe manifest path');
    const actual = crypto.createHash('sha256').update(fs.readFileSync(path.join(root, file))).digest('hex');
    assert.equal(actual, expected, `changed protected source/asset: ${file}`);
  }
  const event = fs.readFileSync(path.join(root, 'src/app/exhibition/ijak/page.tsx'), 'utf8');
  assert.ok(event.includes('data-ijak-publication-event') && event.includes('AI로 생성한'));
  assert.ok(!event.includes('school-ground.webp') && !event.includes('운동회') && !event.includes('m.blog.naver.com'));
  assert.ok(fs.readFileSync(path.join(root, 'src/app/exhibition/page.tsx'), 'utf8').includes('href="/exhibition/ijak"'));
  const pages = JSON.parse(fs.readFileSync(path.join(root, 'src/app/exhibition/ijak/osaka/pages.json'), 'utf8'));
  assert.equal(pages.length, 24);
  pages.forEach((p, i) => assert.equal(p.src, `/exhibition-events/ijak/osaka-${String(i + 1).padStart(2, '0')}.jpg`));
  assert.equal(manifest.externalLinks.length, 3);
  manifest.externalLinks.forEach(url => assert.ok(event.includes(url), 'missing approved external link'));
  console.log(`Production preservation verified: ${Object.keys(manifest.files).length} pinned files; Ijak 24 pages/6 covers/3 links and approved studio/video retained.`);
} catch (error) {
  console.error('PRODUCTION_PRESERVATION_BLOCKED: ' + error.message);
  console.error('This checkout is not the complete approved release. See RELEASE-HANDOFF.md. Do not upload artwork to public Git or disable the guard; integrate the latest production source with the private canonical release.');
  process.exitCode = 1;
}

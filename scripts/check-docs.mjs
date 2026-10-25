import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const documents = ['README.md', 'DEPLOYMENT.md'];
const content = new Map(documents.map((file) => [file, readFileSync(resolve(root, file), 'utf8')]));

for (const [file, text] of content) {
  assert.equal((text.match(/^# /gm) || []).length, 1, `${file}: expected one H1`);
  assert.ok(text.endsWith('\n'), `${file}: missing final newline`);
  assert.ok(!text.includes('\r'), `${file}: use LF line endings`);
  assert.ok(!/\S[ \t]+$/m.test(text), `${file}: trailing whitespace`);
  assert.equal((text.match(/^```/gm) || []).length % 2, 0, `${file}: unclosed code fence`);
  for (const [, target] of text.matchAll(/\]\(([^\s)]+)\)/g)) {
    if (target.startsWith('#')) continue;
    if (/^https?:\/\//.test(target)) {
      const url = new URL(target);
      assert.equal(url.protocol, 'https:', `${file}: use HTTPS for ${target}`);
      continue;
    }
    assert.ok(!target.includes('://'), `${file}: unsupported link ${target}`);
    assert.ok(existsSync(resolve(root, target.split('#')[0])), `${file}: missing local link ${target}`);
  }
}

const readme = content.get('README.md');
for (const repo of ['ecommerce-shop', 'blog-seo', 'dashboard-admin', 'habit-tracker']) {
  const url = `https://github.com/betrayalove/${repo}`;
  assert.ok(readme.includes(`](${url})`), `README.md: missing repository ${repo}`);
  assert.ok(readme.includes(`${url}/actions/workflows/ci.yml/badge.svg?branch=main`), `README.md: missing CI badge for ${repo}`);
  assert.ok(readme.includes(`](${url}/actions/workflows/ci.yml)`), `README.md: missing CI workflow link for ${repo}`);
}
for (const host of ['ecommerce-shop-seven-phi', 'blog-seo-swart', 'dashboard-admin-six-pi', 'habit-tracker-delta-black']) {
  assert.ok(readme.includes(`](https://${host}.vercel.app)`), `README.md: missing production demo ${host}`);
}
for (const required of ['Node.js 24', 'npm --prefix server ci', 'npm run typecheck', 'npm run e2e', '](DEPLOYMENT.md)']) {
  assert.ok(readme.includes(required), `README.md: missing setup information ${required}`);
}
const deployment = content.get('DEPLOYMENT.md');
for (const variable of ['API_ORIGIN', 'JWT_SECRET', 'CORS_ORIGIN', 'ALLOWED_ORIGINS', 'VITE_WS_URL', 'NEXT_PUBLIC_SITE_URL']) {
  assert.ok(deployment.includes(variable), `DEPLOYMENT.md: missing variable ${variable}`);
}
assert.ok(!/JWT_SECRET\s*=\s*\S+/.test(deployment), 'DEPLOYMENT.md: do not put secret values in documentation');
console.log('Documentation checks passed: required links, setup, deployment variables and Markdown format. No network requests.');

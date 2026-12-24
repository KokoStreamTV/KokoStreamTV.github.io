import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import test from 'node:test';

test('all page anchors and local assets resolve, including stylesheet font assets', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const icons = await readFile(new URL('../_includes/koko-icons.html', import.meta.url), 'utf8');
  const ids = [...(html + icons).matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, 'Duplicate element IDs');
  for (const match of html.matchAll(/(?:href|xlink:href)="#([^"]+)"/g)) {
    assert.ok(ids.includes(match[1]), `Missing target ${match[1]}`);
  }
  for (const match of html.matchAll(/(?:href|src)="\.\/([^"#]+)"/g)) {
    await access(new URL('../' + match[1], import.meta.url));
  }
  const css = await readFile(new URL('../assets/koko-brand.css', import.meta.url), 'utf8');
  for (const match of css.matchAll(/url\(['"](\.\/[^'"]+)['"]\)/g)) {
    await access(new URL('../assets/' + match[1], import.meta.url));
  }
  assert.match(html, /^layout: landing$/m);
  const config = await readFile(new URL('../_config.yml', import.meta.url), 'utf8');
  for (const [, id] of config.matchAll(/url: "\/#([^"]+)"/g)) assert.ok(ids.includes(id), 'Missing ' + id);
  const cards = await readFile(new URL('../_data/media_categories.yml', import.meta.url), 'utf8');
  for (const [, icon] of cards.matchAll(/icon: "([^"]+)"/g)) assert.ok(ids.includes(icon), 'Missing ' + icon);
});

test('project actions work without JavaScript and do not promise a finished release', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /label: Follow development\s+url: https:\/\/github.com\/KokoStreamTV\/Koko/);
  assert.match(html, /href="https:\/\/docs.lizardbyte.dev\/projects\/koko\/latest\/"/);
  assert.match(html, /In development/);
  assert.match(html, /not a finished product/);
  assert.doesNotMatch(html, /\/releases\/latest|Download now|Open.source/i);
  const donations = [...html.matchAll(/class="button button-outline" href="(https:\/\/[^\"]+)"/g)];
  assert.equal(donations.length, 3);
});

// @vitest-environment node
import {test} from 'vitest';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/theme.css', import.meta.url), 'utf8');
const luminance = hex => {
  const rgb = hex.slice(1).match(/../g).map(part => parseInt(part, 16) / 255).map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4);
  return rgb[0] * .2126 + rgb[1] * .7152 + rgb[2] * .0722;
};
const ratio = (a, b) => (Math.max(luminance(a), luminance(b)) + .05) / (Math.min(luminance(a), luminance(b)) + .05);
for (const [mode, selector] of [['light', '.a360-root {'], ['dark', '.a360-root[data-accord-theme="dark"] {']]) {
  test(`${mode} text, selected controls, semantic tones, focus and control boundaries meet contrast targets`, () => {
    const block = css.slice(css.indexOf(selector)).split('}')[0];
    const tokens = Object.fromEntries([...block.matchAll(/--a360-([\w-]+): (#[\da-f]{6});/g)].map(match => [match[1], match[2]]));
    const pairs = [];
    for (const foreground of ['text', 'muted']) for (const background of ['canvas', 'surface', 'muted-surface']) pairs.push([foreground, background, 4.5]);
    pairs.push(['accent-text', 'accent', 4.5], ['accent-text', 'accent-hover', 4.5], ['accent', 'accent-soft', 4.5]);
    for (const tone of ['success', 'warning', 'danger', 'info']) pairs.push([tone, `${tone}-soft`, 4.5]);
    for (const background of ['canvas', 'surface', 'muted-surface']) pairs.push(['focus', background, 3], ['control-border', background, 3]);
    for (const [foreground, background, minimum] of pairs) {
      const contrast = ratio(tokens[foreground], tokens[background]);
      assert.ok(contrast >= minimum, `${foreground} on ${background}: ${contrast.toFixed(2)} < ${minimum}`);
    }
    console.log(`${mode}: minimum text contrast ${Math.min(...pairs.filter(p => p[2] === 4.5).map(([a, b]) => ratio(tokens[a], tokens[b]))).toFixed(2)}:1`);
  });
}
test('system dark palette stays identical to explicit dark', () => {
  const explicit = css.split('.a360-root[data-accord-theme="dark"] {')[1].split('}')[0].trim();
  const system = css.split('.a360-root[data-accord-theme="system"] {')[1].split('}')[0].trim().replace(/^    /gm, '  ');
  assert.equal(system, explicit);
});

test('Accord360 product text and controls stay readable on the shared light and dark surfaces', async () => {
  const { productPalettes } = await import('../dist/theme.js');
  const palette = productPalettes.find(item => item.id === 'accord360');
  const shared = css.split('/* Shared product surfaces')[1];
  const surfaces = [...shared.matchAll(/--a360-([\w-]+): light-dark\(([^,]+), ([^)]+)\)/g)];
  for (const [mode, index] of [['light', 2], ['dark', 3]]) {
    const values = Object.fromEntries(surfaces.map(entry => [entry[1], entry[index] === 'white' ? '#ffffff' : entry[index]]));
    const {primary, primaryForeground, primaryHover} = palette[mode];
    for (const background of ['surface', 'canvas', 'muted-surface']) {
      for (const text of ['text', 'muted']) assert.ok(ratio(values[text], values[background]) >= 4.5);
      assert.ok(ratio(values['control-border'], values[background]) >= 3);
      assert.ok(ratio(primary, values[background]) >= 3);
    }
    assert.ok(ratio(primaryForeground, primary) >= 4.5);
    assert.ok(ratio(primaryForeground, primaryHover) >= 4.5);
  }
});

const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');

const page = readFileSync(join(__dirname, '..', 'index.html'), 'utf8');

test('every control listens for pointer events, so fingers work as well as a mouse', () => {
  assert.equal(page.match(/['"]mouse(move|up|down|leave)|\bonmouse(up|down|leave)/g), null);
  assert.match(page, /touch-action: none/);
});

test('the chosen theme is saved', () => {
  assert.match(page, /localStorage\.setItem\('cyberdeck_theme'/);
});

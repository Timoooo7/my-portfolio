import { test } from 'node:test';
import assert from 'node:assert/strict';
import { customers, menu, waMessage, rupiah } from '../src/demo/fake-data.js';
import { parts } from '../src/content/yumora.js';
import { yumoraFacts } from '../src/content/site.js';

test('demo phone numbers are fake (0000 block)', () => {
  for (const c of customers) assert.match(c.wa, /^08\d{2}-0000-\d{4}$/);
});
test('demo names are marked as samples', () => {
  for (const c of customers) assert.match(c.name, /\(sample\)$/);
});
test('5 demo parts, each with why, trade-off and who', () => {
  assert.equal(parts.length, 5);
  for (const p of parts) for (const k of ['why', 'cost', 'who', 'title']) assert.ok(p[k]?.length > 10, `${p.key}.${k}`);
});
test('case study numbers match the Yumora report', () => {
  assert.deepEqual(yumoraFacts.map((f) => f.num), ['Rp 0', '17 → 4', '1×', '2']);
});
test('WhatsApp text lists items, total and order code', () => {
  const t = waMessage([{ ...menu[0], qty: 2 }, { ...menu[1], qty: 0 }], 'Sari');
  assert.match(t, /2× Classic sugar donut/);
  assert.doesNotMatch(t, /Chocolate/);
  assert.match(t, /Total: Rp 16\.000/);
  assert.match(t, /Order code: YM-DEMO-7Q/);
  assert.equal(rupiah(1262000), 'Rp 1.262.000');
});

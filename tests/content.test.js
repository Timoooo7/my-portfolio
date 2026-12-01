import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chapters } from '../src/content/yumora.js';
import { yumoraFacts, steps, values } from '../src/content/site.js';

test('every screenshot file exists and has alt text and a caption', () => {
  for (const c of chapters) for (const s of c.shots) {
    assert.ok(existsSync('public' + s.src), s.src);
    assert.ok(s.alt.length > 10 && s.caption.length > 2, s.src);
  }
});
test('each chapter has what the client said, the need and the result', () => {
  assert.equal(chapters.length, 5);
  for (const c of chapters) for (const k of ['said', 'need', 'result']) assert.ok(c[k]?.length > 20, k);
});
test('case study numbers match the Yumora report', () => {
  assert.deepEqual(yumoraFacts.map((f) => f.num), ['Rp 0', '17 → 4', '1×', '2']);
});
test('4 values and 4 process steps', () => { assert.equal(values.length, 4); assert.equal(steps.length, 4); });

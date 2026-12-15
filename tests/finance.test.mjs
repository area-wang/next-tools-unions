import test from 'node:test';
import assert from 'node:assert/strict';
import { mortgage, renovation, freedom } from '../src/app/finance.ts';

test('零利率和等额本息', () => {
  assert.equal(mortgage(120000, 1, 0).first, 10000);
  assert.equal(mortgage(120000, 1, 12).first.toFixed(2), '10661.85');
});
test('等额本金首末月及总利息', () => {
  assert.deepEqual(mortgage(120000, 1, 12, true), {
    first: 11200, last: 10100, interest: 7800, total: 127800,
  });
});
test('装修预备金基于全部支出', () => {
  assert.equal(renovation(90, 1200, 30000, 20000, 5000, 10).total, 179300);
});
test('财务自由目标及零收益', () => {
  assert.deepEqual(freedom(1000, 180000, 10000, 4, 0), { target:300000, gap:120000, months:12 });
  assert.equal(freedom(1000, 0, 0, 4, 5).months, Infinity);
  assert.equal(freedom(1000, 300000, 0, 4, 5).months, 0);
  assert.equal(freedom(1100, 300000, 0, 4, 10).months, 12);
});

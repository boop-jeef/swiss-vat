'use strict';

const assert = require('node:assert');
const { RATES, roundTo5, addVat, extractVat } = require('./index.js');

assert.deepStrictEqual({ ...RATES }, { standard: 8.1, reduced: 2.6, accommodation: 3.8 });

// 5 centimes
const cases = [[0, 0], [1.02, 1], [1.025, 1.05], [1.03, 1.05], [1.07, 1.05], [1.075, 1.1], [1.08, 1.1], [99.98, 100], [-1.03, -1.05], [-1.02, -1], [-0.01, 0]];
for (const [input, expected] of cases) {
  assert.strictEqual(roundTo5(input), expected, `roundTo5(${input})`);
}

assert.deepStrictEqual(addVat(100), { rate: 8.1, net: 100, vat: 8.1, gross: 108.1 });
assert.deepStrictEqual(extractVat(108.1), { rate: 8.1, net: 100, vat: 8.1, gross: 108.1 });
assert.deepStrictEqual(addVat(100, RATES.reduced), { rate: 2.6, net: 100, vat: 2.6, gross: 102.6 });
assert.deepStrictEqual(addVat(19.99, 8.1, { cashRounding: true }), { rate: 8.1, net: 19.99, vat: 1.62, gross: 21.61, payable: 21.6, rounding: -0.01 });
assert.deepStrictEqual(addVat(-100), { rate: 8.1, net: -100, vat: -8.1, gross: -108.1 });
assert.strictEqual(addVat(1.005, 0).net, 1.01);
assert.strictEqual(addVat(0).gross, 0);

// net + vat must always equal gross, to the centime
const cents = (x) => Math.round(x * 100);
for (let c = -3000; c <= 30000; c++) {
  for (const rate of Object.values(RATES)) {
    for (const r of [addVat(c / 100, rate), extractVat(c / 100, rate)]) {
      assert.strictEqual(cents(r.net) + cents(r.vat), cents(r.gross), `${c} at ${rate}`);
    }
  }
  const rounded = roundTo5(c / 100);
  assert.strictEqual(Math.abs(cents(rounded) % 5), 0);
  assert.ok(Math.abs(cents(rounded) - c) <= 2);
}

assert.throws(() => addVat('100'), TypeError);
assert.throws(() => addVat(NaN), TypeError);
assert.throws(() => roundTo5(Infinity), TypeError);
assert.throws(() => addVat(2e9), RangeError);
assert.throws(() => addVat(100, -1), RangeError);
assert.throws(() => addVat(100, 101), RangeError);
assert.throws(() => addVat(100, 8.125), RangeError);

console.log('all tests passed');

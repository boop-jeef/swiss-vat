'use strict';

// Swiss VAT rates in force since 1 January 2024 (percent).
const RATES = Object.freeze({ standard: 8.1, reduced: 2.6, accommodation: 3.8 });

const MAX_AMOUNT = 1e9; // keeps every intermediate product an exact integer

// All arithmetic is done in integer centimes; halves are rounded away from zero.
function toCentimes(amount) {
  if (typeof amount !== 'number' || !Number.isFinite(amount)) {
    throw new TypeError('amount must be a finite number');
  }
  if (Math.abs(amount) > MAX_AMOUNT) {
    throw new RangeError('amount is too large');
  }
  // toPrecision removes binary noise: 1.005 * 100 is 100.49999999999999
  return Math.sign(amount) * Math.round(Number((Math.abs(amount) * 100).toPrecision(15)));
}

function toBasisPoints(rate) {
  if (typeof rate !== 'number' || !Number.isFinite(rate)) {
    throw new TypeError('rate must be a finite number');
  }
  const points = Math.round(rate * 100);
  if (rate < 0 || rate > 100 || Math.abs(rate * 100 - points) > 1e-9) {
    throw new RangeError('rate must be between 0 and 100 with at most two decimals');
  }
  return points;
}

function divideRounded(numerator, denominator) {
  const n = Math.abs(numerator);
  return Math.sign(numerator) * Math.floor((2 * n + denominator) / (2 * denominator));
}

function fromCentimes(centimes) {
  return centimes === 0 ? 0 : centimes / 100; // never return -0
}

function fiveCentimes(centimes) {
  return Math.sign(centimes) * Math.floor((Math.abs(centimes) + 2) / 5) * 5;
}

function result(net, vat, gross, rate, options) {
  const out = { rate, net: fromCentimes(net), vat: fromCentimes(vat), gross: fromCentimes(gross) };
  if (options && options.cashRounding) {
    const payable = fiveCentimes(gross);
    out.payable = fromCentimes(payable);
    out.rounding = fromCentimes(payable - gross);
  }
  return out;
}

/** Rounds an amount in francs to the nearest 0.05. */
function roundTo5(amount) {
  return fromCentimes(fiveCentimes(toCentimes(amount)));
}

/** VAT added on top of a net amount. */
function addVat(net, rate = RATES.standard, options) {
  const n = toCentimes(net);
  const vat = divideRounded(n * toBasisPoints(rate), 10000);
  return result(n, vat, n + vat, rate, options);
}

/** VAT contained in a gross (VAT included) amount. */
function extractVat(gross, rate = RATES.standard, options) {
  const g = toCentimes(gross);
  const net = divideRounded(g * 10000, 10000 + toBasisPoints(rate));
  return result(net, g - net, g, rate, options);
}

module.exports = { RATES, roundTo5, addVat, extractVat };

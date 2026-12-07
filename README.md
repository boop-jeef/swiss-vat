# swiss-vat

Swiss VAT calculator with 5 centime rounding. Computed in integer centimes, no dependencies, TypeScript types included.

Published by [Art Construction](https://art-construction.ch/), a Swiss software publisher for building companies. Free online tools: [art-construction.ch/outils](https://art-construction.ch/outils/).

## Install

From GitHub:

```
npm install github:boop-jeef/swiss-vat
```

## Use

```js
const { RATES, addVat, extractVat, roundTo5 } = require('swiss-vat');

addVat(100);                      // { rate: 8.1, net: 100, vat: 8.1, gross: 108.1 }
extractVat(108.1);                // { rate: 8.1, net: 100, vat: 8.1, gross: 108.1 }
addVat(100, RATES.reduced);       // { rate: 2.6, net: 100, vat: 2.6, gross: 102.6 }
roundTo5(1.03);                   // 1.05

addVat(19.99, RATES.standard, { cashRounding: true });
// { rate: 8.1, net: 19.99, vat: 1.62, gross: 21.61, payable: 21.6, rounding: -0.01 }
```

## Rates

In force since 1 January 2024:

| Key | Rate |
|---|---|
| `standard` | 8.1 % |
| `reduced` | 2.6 % |
| `accommodation` | 3.8 % |

Any other rate with at most two decimals can be passed as a number, for example for older invoices. Check the current rates with the Federal Tax Administration.

## Rounding rules

- VAT and totals are rounded to the centime, halves away from zero.
- 5 centime rounding is optional and applied only to the total to pay, never to the VAT amount. The difference is returned in `rounding`.
- VAT is computed on the amount you pass. If you invoice several lines, add them first.
- Amounts up to 1 000 000 000 francs.

## En français

Calcule la TVA suisse (ajout ou extraction) et arrondit, sur demande, le total à payer à 5 centimes.

## Tests

```
npm test
```

## License

MIT. See `LICENSE`.

export declare const RATES: Readonly<{ standard: 8.1; reduced: 2.6; accommodation: 3.8 }>;

export interface VatOptions {
  /** Also return the total rounded to 0.05 and the rounding difference. */
  cashRounding?: boolean;
}

export interface VatResult {
  rate: number;
  net: number;
  vat: number;
  gross: number;
  /** Present when cashRounding is true. */
  payable?: number;
  /** payable - gross; present when cashRounding is true. */
  rounding?: number;
}

export declare function roundTo5(amount: number): number;
export declare function addVat(net: number, rate?: number, options?: VatOptions): VatResult;
export declare function extractVat(gross: number, rate?: number, options?: VatOptions): VatResult;

export type PriceTableRow = {
  bgfFromM2: number;
  bgfToM2: number;
  netEur: number;
  grossEur: number;
};

export function lookupPriceTableRow<TRow extends PriceTableRow>(rows: readonly TRow[], bgfM2: number): TRow | null {
  return rows.find((row) => bgfM2 >= row.bgfFromM2 && bgfM2 <= row.bgfToM2) ?? null;
}

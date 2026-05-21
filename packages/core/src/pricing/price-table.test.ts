import { describe, expect, it } from "vitest";
import { lookupPriceTableRow } from "./price-table";

const rows = [
  { bgfFromM2: 100, bgfToM2: 149, netEur: 12500, grossEur: 14875 },
  { bgfFromM2: 150, bgfToM2: 199, netEur: 16500, grossEur: 19635 },
  { bgfFromM2: 200, bgfToM2: 254, netEur: 21500, grossEur: 25585 }
];

describe("lookupPriceTableRow", () => {
  it("returns the matching inclusive BGF price row", () => {
    expect(lookupPriceTableRow(rows, 150)).toEqual(rows[1]);
    expect(lookupPriceTableRow(rows, 254)).toEqual(rows[2]);
  });

  it("returns null when BGF is outside the standard table", () => {
    expect(lookupPriceTableRow(rows, 99)).toBeNull();
    expect(lookupPriceTableRow(rows, 255)).toBeNull();
  });
});

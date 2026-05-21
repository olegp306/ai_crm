import { classifyLeadStandardness, lookupPriceTableRow, type PriceTableRow } from "@app/core";

const rows: PriceTableRow[] = [
  { bgfFromM2: 100, bgfToM2: 149, netEur: 12500, grossEur: 14875 },
  { bgfFromM2: 150, bgfToM2: 199, netEur: 16500, grossEur: 19635 },
  { bgfFromM2: 200, bgfToM2: 254, netEur: 21500, grossEur: 25585 }
];

const sampleBgf = 150;
const samplePrice = lookupPriceTableRow(rows, sampleBgf);
const sampleClassification = classifyLeadStandardness({ requestType: "new_build", bgfM2: sampleBgf, priceTableRows: rows });

export default function PriceTableSettingsPage() {
  return (
    <section className="grid gap-5">
      <div>
        <h1 className="text-2xl font-semibold">Price table</h1>
        <p className="text-sm text-muted-foreground">Standard BGF ranges used for initial lead pricing.</p>
      </div>
      <div className="overflow-hidden rounded-lg border border-border bg-white">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-muted text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">BGF range</th>
              <th className="px-4 py-3 font-medium">Net</th>
              <th className="px-4 py-3 font-medium">Gross</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={`${row.bgfFromM2}-${row.bgfToM2}`} className="border-t border-border">
                <td className="px-4 py-3">{row.bgfFromM2}-{row.bgfToM2} m2</td>
                <td className="px-4 py-3">{row.netEur.toLocaleString("en-US")} EUR</td>
                <td className="px-4 py-3">{row.grossEur.toLocaleString("en-US")} EUR</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="rounded-lg border border-border bg-white p-4 text-sm text-muted-foreground">
        Sample {sampleBgf} m2 lead is {sampleClassification.isStandard ? "standard" : "manual"}.
        {samplePrice ? ` Matched net price: ${samplePrice.netEur.toLocaleString("en-US")} EUR.` : null}
      </div>
    </section>
  );
}

import { describe, expect, it } from "vitest";
import { createDemoSeedData } from "./seed-data";

describe("createDemoSeedData", () => {
  it("creates a usable demo workspace dataset", () => {
    const seed = createDemoSeedData(new Date("2026-05-21T00:00:00.000Z"));

    expect(seed.workspace.name).toBe("Demo Architecture Studio");
    expect(seed.owner.email).toBe("owner@example.com");
    expect(seed.priceTableRows.length).toBeGreaterThan(0);
    expect(seed.clients.map((client) => client.clientId)).toEqual(["C-2026-001", "C-2026-002"]);
    expect(seed.leads.map((lead) => lead.leadId)).toEqual(["L-2026-001", "L-2026-002"]);
    expect(seed.projects.map((project) => project.projectId)).toEqual(["P-2026-001"]);
  });
});

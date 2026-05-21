import { getNextBusinessId } from "@app/core";

export type DemoSeedData = ReturnType<typeof createDemoSeedData>;

export function createDemoSeedData(now = new Date()) {
  const clientIds: string[] = [];
  const leadIds: string[] = [];
  const projectIds: string[] = [];

  const nextClientId = () => {
    const id = getNextBusinessId({ kind: "client", now, existingIds: clientIds });
    clientIds.push(id);
    return id;
  };
  const nextLeadId = () => {
    const id = getNextBusinessId({ kind: "lead", now, existingIds: leadIds });
    leadIds.push(id);
    return id;
  };
  const nextProjectId = () => {
    const id = getNextBusinessId({ kind: "project", now, existingIds: projectIds });
    projectIds.push(id);
    return id;
  };

  return {
    workspace: {
      name: "Demo Architecture Studio",
      brandName: "Studio OS Demo",
      primaryColor: "#1c1917"
    },
    owner: {
      email: "owner@example.com",
      name: "Demo Owner"
    },
    priceTableRows: [
      { bgfFromM2: 100, bgfToM2: 149, netEur: "12500", grossEur: "14875" },
      { bgfFromM2: 150, bgfToM2: 199, netEur: "16500", grossEur: "19635" },
      { bgfFromM2: 200, bgfToM2: 254, netEur: "21500", grossEur: "25585" }
    ],
    clients: [
      {
        clientId: nextClientId(),
        name: "Anna Beispiel",
        clientType: "private",
        language: "de",
        email: "anna@example.com",
        phone: "+49 30 000000",
        source: "referral",
        status: "active"
      },
      {
        clientId: nextClientId(),
        name: "Musterbau GmbH",
        clientType: "company",
        language: "de",
        email: "kontakt@musterbau.example",
        phone: "+49 30 111111",
        source: "cold_outreach",
        status: "active"
      }
    ],
    leads: [
      {
        leadId: nextLeadId(),
        temperature: "warm",
        requestType: "new_build",
        urgency: "medium",
        bgfM2: "150",
        projectAddress: "Beispielstrasse 1, Berlin",
        isStandard: true,
        status: "new",
        rawInput: "Client asks for standard new build pricing around 150 BGF."
      },
      {
        leadId: nextLeadId(),
        temperature: "cold",
        requestType: "renovation",
        urgency: "low",
        projectAddress: "Altbauweg 12, Potsdam",
        isStandard: false,
        status: "needs_pricing",
        rawInput: "Complex renovation with likely manual pricing."
      }
    ],
    projects: [
      {
        projectId: nextProjectId(),
        projectName: "Beispielstrasse New Build",
        projectAddress: "Beispielstrasse 1, Berlin",
        projectType: "new_build",
        currentPhase: "Negotiations",
        status: "active"
      }
    ]
  };
}

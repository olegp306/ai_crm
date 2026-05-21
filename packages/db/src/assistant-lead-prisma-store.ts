import type { CreateLeadFromAssistantInput, CreatedLeadRecord } from "@app/assistant";

type LeadRow = {
  id: string;
  workspaceId: string;
  leadId: string;
  status: string;
  rawInput: string | null;
};

export type AssistantLeadPrismaClientLike = {
  lead: {
    findMany(args: unknown): Promise<LeadRow[]>;
    create(args: unknown): Promise<LeadRow>;
  };
};

export type AssistantLeadStore = {
  list(workspaceId: string): Promise<CreatedLeadRecord[]>;
  create(input: CreateLeadFromAssistantInput): Promise<CreatedLeadRecord>;
};

export function createAssistantLeadPrismaStore(client: AssistantLeadPrismaClientLike): AssistantLeadStore {
  return {
    async list(workspaceId) {
      const rows = await client.lead.findMany({
        where: { workspaceId },
        orderBy: { createdDate: "desc" }
      });

      return rows.map(toCreatedLeadRecord);
    },

    async create(input) {
      const row = await client.lead.create({
        data: input
      });

      return toCreatedLeadRecord(row);
    }
  };
}

function toCreatedLeadRecord(row: LeadRow): CreatedLeadRecord {
  return {
    id: row.id,
    workspaceId: row.workspaceId,
    leadId: row.leadId,
    status: "new",
    rawInput: row.rawInput ?? ""
  };
}

import { listAssistantCreatedLeads } from "../assistant/lead-execution-store";
import { getWorkspaceSession } from "../../workspace-session";

export default async function LeadsPage() {
  const session = await getWorkspaceSession();
  const assistantLeads = await listAssistantCreatedLeads(session.workspaceId);

  return (
    <section className="grid gap-4">
      <div>
        <h1 className="text-2xl font-semibold">Leads</h1>
        <p className="text-sm text-muted-foreground">Inbound and converted opportunities.</p>
      </div>
      <div className="rounded-lg border border-border bg-white p-4 text-sm">
        {assistantLeads.length > 0 ? (
          <div className="grid gap-3">
            {assistantLeads.map((lead) => (
              <div key={lead.id} className="grid gap-1 border-b border-border pb-3 last:border-0 last:pb-0">
                <p className="font-semibold text-foreground">{lead.leadId}</p>
                <p className="text-muted-foreground">{lead.rawInput}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">Lead table will render here.</p>
        )}
      </div>
      <a href="/leads/intake-preview" className="w-fit rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
        Open intake preview
      </a>
    </section>
  );
}

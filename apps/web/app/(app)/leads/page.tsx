import { listAssistantCreatedLeads } from "../assistant/lead-execution-store";
import { getWorkspaceSession } from "../../workspace-session";
import { createLeadsDashboardViewModel } from "./leads-dashboard-store";

export default async function LeadsPage() {
  const session = await getWorkspaceSession();
  const assistantLeads = await listAssistantCreatedLeads(session.workspaceId);
  const dashboard = createLeadsDashboardViewModel(assistantLeads);

  return (
    <section className="grid gap-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">L01 · Lead Intake</p>
          <h1 className="mt-1 text-2xl font-semibold">Leads</h1>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            Inbound and converted opportunities, from raw assistant intake to KP draft and follow-up.
          </p>
        </div>
        <a
          href="/leads/intake-preview"
          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm"
        >
          Open intake preview
        </a>
      </div>

      <div className="grid gap-3 md:grid-cols-4">
        <MetricCard label="Total leads" value={dashboard.total} helper="Assistant-created records" />
        <MetricCard label="New intake" value={dashboard.newCount} helper="Needs first review" />
        <MetricCard label="KP draft" value={dashboard.kpCount} helper="Offer work in progress" />
        <MetricCard label="Follow-up" value={dashboard.followupCount} helper="Next touch required" />
      </div>

      <div className="overflow-hidden rounded-lg border border-border bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
          <div>
            <h2 className="text-base font-semibold">Lead pipeline</h2>
            <p className="text-sm text-muted-foreground">A compact board for the first L01 workflow pass.</p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-semibold text-muted-foreground">
            <span className="rounded-md bg-muted px-2 py-1">Assistant intake</span>
            <span className="rounded-md bg-muted px-2 py-1">KP</span>
            <span className="rounded-md bg-muted px-2 py-1">Follow-up</span>
          </div>
        </div>

        {dashboard.total > 0 ? (
          <div className="grid gap-3 p-3 lg:grid-cols-4">
            {dashboard.lanes.map((lane) => (
              <section key={lane.id} className="min-h-52 rounded-lg border border-border bg-muted/30 p-3">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold">{lane.title}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{lane.description}</p>
                  </div>
                  <span className="rounded-md bg-white px-2 py-1 text-xs font-semibold text-muted-foreground">
                    {lane.cards.length}
                  </span>
                </div>

                <div className="grid gap-2">
                  {lane.cards.length > 0 ? (
                    lane.cards.map((lead) => <LeadCard key={lead.id} lead={lead} />)
                  ) : (
                    <p className="rounded-lg border border-dashed border-border bg-white/70 p-3 text-xs text-muted-foreground">
                      No leads in this stage.
                    </p>
                  )}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="grid gap-3 p-6 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">No leads yet.</p>
            <p>
              Use Assistant to paste a raw client message, then confirm the create-lead action. New records will appear here
              with KP and follow-up status.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

function MetricCard({ label, value, helper }: { label: string; value: number; helper: string }) {
  return (
    <article className="rounded-lg border border-border bg-white p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-foreground">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{helper}</p>
    </article>
  );
}

function LeadCard({
  lead
}: {
  lead: {
    leadId: string;
    rawInput: string;
    status: string;
    sourceLabel: string;
  };
}) {
  return (
    <article className="grid gap-2 rounded-lg border border-border bg-white p-3 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-foreground">{lead.leadId}</p>
        <span className="rounded-md bg-primary/10 px-2 py-1 text-xs font-semibold text-primary">{lead.sourceLabel}</span>
      </div>
      <p className="line-clamp-3 text-sm text-muted-foreground">{lead.rawInput}</p>
      <div className="flex flex-wrap gap-2">
        <span className="rounded-md bg-muted px-2 py-1 text-xs font-semibold text-muted-foreground">
          {lead.status}
        </span>
      </div>
    </article>
  );
}

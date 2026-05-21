import { prisma } from "@app/db";
import { getWorkspaceSession } from "../../workspace-session";
import { createManualLeadAction, createTelegramLeadAction, updateLeadAction } from "./actions";
import { LeadsTable } from "./leads-table";
import { createLeadTableRows } from "./lead-table-store";

export default async function LeadsPage() {
  const session = await getWorkspaceSession();
  const leadRecords = await prisma.lead.findMany({
    where: { workspaceId: session.workspaceId, archivedAt: null },
    orderBy: [{ createdDate: "desc" }, { leadId: "asc" }],
    select: {
      id: true,
      leadId: true,
      clientRecordId: true,
      createdDate: true,
      temperature: true,
      requestType: true,
      urgency: true,
      budgetEur: true,
      desiredStart: true,
      desiredMoveIn: true,
      bgfM2: true,
      wohnflaecheM2: true,
      projectAddress: true,
      isStandard: true,
      status: true,
      rawInput: true,
      missingData: true,
      kpGeneratedDocumentId: true,
      kpSentDate: true,
      followup1Date: true,
      followupStatus: true,
      outcome: true,
      outcomeReason: true,
      projectRecordId: true
    }
  });
  const leadRows = createLeadTableRows(leadRecords);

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
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
        <form action={createManualLeadAction} className="grid gap-3 rounded-lg border border-border bg-white p-4">
          <div>
            <h2 className="text-base font-semibold">Create lead</h2>
            <p className="mt-1 text-sm text-muted-foreground">Manual web intake uses the same L01 pipeline as assistant and future integrations.</p>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <label className="grid gap-1 text-sm">
              <span className="font-medium text-foreground">Client name</span>
              <input name="clientName" className="rounded-md border border-border px-3 py-2" placeholder="Anna Beispiel" />
            </label>
            <label className="grid gap-1 text-sm">
              <span className="font-medium text-foreground">Request type</span>
              <select name="requestType" defaultValue="new_build" className="rounded-md border border-border px-3 py-2">
                <option value="new_build">New build</option>
                <option value="renovation">Renovation</option>
              </select>
            </label>
            <label className="grid gap-1 text-sm">
              <span className="font-medium text-foreground">Email</span>
              <input name="email" type="email" className="rounded-md border border-border px-3 py-2" placeholder="anna@example.com" />
            </label>
            <label className="grid gap-1 text-sm">
              <span className="font-medium text-foreground">Phone</span>
              <input name="phone" className="rounded-md border border-border px-3 py-2" placeholder="+49 170 123456" />
            </label>
            <label className="grid gap-1 text-sm md:col-span-2">
              <span className="font-medium text-foreground">Project address</span>
              <input name="projectAddress" className="rounded-md border border-border px-3 py-2" placeholder="Chiemseeufer 7" />
            </label>
            <label className="grid gap-1 text-sm">
              <span className="font-medium text-foreground">BGF m2</span>
              <input name="bgfM2" inputMode="decimal" className="rounded-md border border-border px-3 py-2" placeholder="150" />
            </label>
          </div>
          <label className="grid gap-1 text-sm">
            <span className="font-medium text-foreground">Raw request</span>
            <textarea name="rawInput" className="min-h-24 rounded-md border border-border px-3 py-2" placeholder="Paste notes from a call, email, DM, or assistant transcript" />
          </label>
          <button type="submit" className="w-fit rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
            Create lead
          </button>
        </form>

        <form action={createTelegramLeadAction} className="grid content-start gap-3 rounded-lg border border-border bg-white p-4">
          <div>
            <h2 className="text-base font-semibold">Telegram intake</h2>
            <p className="mt-1 text-sm text-muted-foreground">Paste an inbound Telegram request now; the later bot/webhook can call this same draft pipeline.</p>
          </div>
          <label className="grid gap-1 text-sm">
            <span className="font-medium text-foreground">Sender name</span>
            <input name="telegramFromName" className="rounded-md border border-border px-3 py-2" placeholder="Telegram contact" />
          </label>
          <label className="grid gap-1 text-sm">
            <span className="font-medium text-foreground">Message URL</span>
            <input name="telegramMessageUrl" className="rounded-md border border-border px-3 py-2" placeholder="https://t.me/..." />
          </label>
          <label className="grid gap-1 text-sm">
            <span className="font-medium text-foreground">Message text</span>
            <textarea
              name="telegramMessageText"
              className="min-h-32 rounded-md border border-border px-3 py-2"
              placeholder="Новый дом, BGF 180, Chiemseeufer 7, email, phone"
            />
          </label>
          <button type="submit" className="w-fit rounded-lg border border-border px-4 py-2 text-sm font-semibold">
            Create from Telegram
          </button>
        </form>
      </div>
      <LeadsTable rows={leadRows} updateLeadAction={updateLeadAction} />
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

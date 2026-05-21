import { CrmList } from "../crm-list";
import { listLeadRows } from "../crm-list-store";
import { getWorkspaceSession } from "../../workspace-session";
import { createManualLeadAction, createTelegramLeadAction } from "./actions";

export default async function LeadsPage() {
  const session = await getWorkspaceSession();
  const leads = await listLeadRows(session.workspaceId);

  return (
    <section className="grid gap-4">
      <div>
        <h1 className="text-2xl font-semibold">Leads</h1>
        <p className="text-sm text-muted-foreground">Inbound and converted opportunities.</p>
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
      <CrmList kind="leads" rows={leads} />
      <a href="/leads/intake-preview" className="w-fit rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
        Open intake preview
      </a>
    </section>
  );
}

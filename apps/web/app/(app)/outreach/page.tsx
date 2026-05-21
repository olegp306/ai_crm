import { revalidatePath } from "next/cache";
import { parseColdTargetCsv } from "@app/core";
import { prisma } from "@app/db";
import { getWorkspaceSession } from "../../workspace-session";

async function readImportText(formData: FormData, textField: string, fileField: string): Promise<string> {
  const file = formData.get(fileField);
  if (file instanceof File && file.size > 0) {
    return file.text();
  }

  return String(formData.get(textField) ?? "");
}

async function replaceColdTargets(formData: FormData) {
  "use server";

  const session = await getWorkspaceSession();
  const input = await readImportText(formData, "coldTargetsText", "coldTargetsFile");
  const preview = parseColdTargetCsv(input);

  if (preview.warnings.length > 0) {
    throw new Error(preview.warnings.map((warning) => `Row ${warning.rowNumber}: ${warning.message}`).join("\n"));
  }

  await prisma.outreachTouch.deleteMany({ where: { workspaceId: session.workspaceId } });
  await prisma.coldTarget.deleteMany({ where: { workspaceId: session.workspaceId } });
  await prisma.coldTarget.createMany({
    data: preview.rows.map((target) => ({
      workspaceId: session.workspaceId,
      targetId: target.targetId,
      companyName: target.companyName,
      website: target.website,
      region: target.region,
      address: target.address,
      contactPerson: target.contactPerson,
      contactRole: target.contactRole,
      email: target.email,
      phone: target.phone,
      linkedinUrl: target.linkedinUrl,
      fitScore: target.fitScore,
      priority: target.priority,
      notesResearch: target.notesResearch,
      currentTouch: 1
    }))
  });

  revalidatePath("/outreach");
}

export default async function OutreachPage() {
  const session = await getWorkspaceSession();
  const targets = await prisma.coldTarget.findMany({
    where: { workspaceId: session.workspaceId, archivedAt: null },
    orderBy: [{ fitScore: "desc" }, { targetId: "asc" }]
  });

  return (
    <section className="grid gap-4">
      <div>
        <h1 className="text-2xl font-semibold">Outreach</h1>
        <p className="text-sm text-muted-foreground">Cold targets and cadence execution.</p>
      </div>

      <form action={replaceColdTargets} className="grid gap-3 rounded-lg border border-border bg-white p-4">
        <textarea
          name="coldTargetsText"
          className="min-h-32 rounded-md border border-border px-3 py-2 text-sm"
          placeholder="Paste target_id TSV or CSV here"
        />
        <div className="flex flex-wrap items-center gap-3">
          <input name="coldTargetsFile" type="file" accept=".csv,.tsv,.txt" className="text-sm" />
          <button type="submit" className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
            Replace targets
          </button>
        </div>
      </form>

      <div className="rounded-lg border border-border bg-white p-4 text-sm">
        {targets.length > 0 ? (
          <div className="grid gap-3">
            {targets.map((target) => (
              <article key={target.id} className="grid gap-1 border-b border-border pb-3 last:border-0 last:pb-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-foreground">{target.companyName}</p>
                  <span className="text-xs font-medium text-muted-foreground">
                    {target.targetId} · fit {target.fitScore ?? "-"} · {target.priority ?? "normal"}
                  </span>
                </div>
                <p className="text-muted-foreground">{[target.region, target.address].filter(Boolean).join(" · ")}</p>
                <p className="text-muted-foreground">{[target.contactPerson, target.email, target.phone].filter(Boolean).join(" · ")}</p>
                {target.notesResearch ? <p className="line-clamp-2 text-muted-foreground">{target.notesResearch}</p> : null}
              </article>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No cold targets found yet.</p>
        )}
      </div>
    </section>
  );
}

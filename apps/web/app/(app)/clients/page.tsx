import { CrmList } from "../crm-list";
import { listClientRows } from "../crm-list-store";
import { getWorkspaceSession } from "../../workspace-session";

export default async function ClientsPage() {
  const session = await getWorkspaceSession();
  const clients = await listClientRows(session.workspaceId);

  return (
    <section className="grid gap-4">
      <div>
        <h1 className="text-2xl font-semibold">Clients</h1>
        <p className="text-sm text-muted-foreground">People and companies connected to leads and projects.</p>
      </div>
      <CrmList kind="clients" rows={clients} />
    </section>
  );
}

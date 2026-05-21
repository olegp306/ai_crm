import { CrmList } from "../crm-list";
import { listProjectRows } from "../crm-list-store";
import { getWorkspaceSession } from "../../workspace-session";

export default async function ProjectsPage() {
  const session = await getWorkspaceSession();
  const projects = await listProjectRows(session.workspaceId);

  return (
    <section className="grid gap-4">
      <div>
        <h1 className="text-2xl font-semibold">Projects</h1>
        <p className="text-sm text-muted-foreground">Project operations, tasks, decisions, and documents.</p>
      </div>
      <CrmList kind="projects" rows={projects} />
    </section>
  );
}

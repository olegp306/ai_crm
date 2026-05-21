import { AssistantDrawer } from "@/components/assistant-drawer";
import { AppSidebar } from "@/components/app-sidebar";
import { WorkspaceSessionProvider } from "@/components/workspace-session-provider";
import { createWorkspaceThemeStyle } from "@app/ui";
import { getWorkspaceSession } from "../workspace-session";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await getWorkspaceSession();

  return (
    <WorkspaceSessionProvider session={session}>
      <div
        className="grid min-h-screen grid-cols-1 bg-background text-foreground lg:grid-cols-[248px_minmax(0,1fr)]"
        style={createWorkspaceThemeStyle({ primaryColor: session.primaryColor })}
      >
        <AppSidebar locale="en" />
        <div className="min-w-0">
          <header className="flex h-14 items-center justify-between border-b border-border bg-white px-4 lg:px-6">
            <div>
              <p className="text-sm font-semibold">{session.workspaceName}</p>
              <p className="text-xs text-muted-foreground">{session.workspaceDescription}</p>
            </div>
            <p className="text-xs font-semibold text-muted-foreground">{session.userName}</p>
          </header>
          <main className="min-w-0 p-4 lg:p-6">{children}</main>
        </div>
        <AssistantDrawer />
      </div>
    </WorkspaceSessionProvider>
  );
}

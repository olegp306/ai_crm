import type { SupportedLocale } from "@app/ui";
import { getAppNavigationItems } from "./app-navigation";

export function AppSidebar({ locale = "en" }: { locale?: SupportedLocale }) {
  const items = getAppNavigationItems(locale);

  return (
    <aside className="hidden border-r border-border bg-white px-4 py-5 lg:block">
      <div className="mb-6 text-base font-semibold">Studio OS</div>
      <nav className="grid gap-1">
        {items.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
          >
            <item.icon aria-hidden="true" className="h-4 w-4" />
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}

import { describe, expect, it } from "vitest";
import { getAppNavigationItems } from "./app-navigation";

describe("getAppNavigationItems", () => {
  it("covers the first-card workspace shell routes in order", () => {
    expect(getAppNavigationItems("en").map((item) => ({ href: item.href, label: item.label }))).toEqual([
      { href: "/today", label: "Today" },
      { href: "/clients", label: "Clients" },
      { href: "/leads", label: "Leads" },
      { href: "/projects", label: "Projects" },
      { href: "/outreach", label: "Outreach" },
      { href: "/content", label: "Content" },
      { href: "/assistant/preview", label: "Assistant" },
      { href: "/settings", label: "Settings" }
    ]);
  });
});

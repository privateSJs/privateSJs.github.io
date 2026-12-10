import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRouter,
} from "@tanstack/react-router";
import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import i18n from "../../app/i18n.ts";
import { NAV_ITEMS } from "../../content/navigation.ts";
import { Header } from "./Header.tsx";

function renderHeaderAt(path: string) {
  const rootRoute = createRootRoute({ component: Header });
  const router = createRouter({
    routeTree: rootRoute,
    history: createMemoryHistory({ initialEntries: [path] }),
  });
  render(<RouterProvider router={router} />);
}

describe("Header", () => {
  beforeEach(async () => {
    await i18n.changeLanguage("en");
  });

  it("links to every page", async () => {
    renderHeaderAt("/");
    const nav = await screen.findByRole("navigation");

    const hrefs = within(nav)
      .getAllByRole("link")
      .map((link) => link.getAttribute("href"));

    expect(hrefs).toEqual(NAV_ITEMS.map((item) => item.to));
  });

  it("marks the current page", async () => {
    renderHeaderAt("/after-hours");
    const nav = await screen.findByRole("navigation");

    expect(within(nav).getByRole("link", { name: "After hours" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(within(nav).getByRole("link", { name: "Start" })).not.toHaveAttribute("aria-current");
  });
});

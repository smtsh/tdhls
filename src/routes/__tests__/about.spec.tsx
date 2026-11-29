import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { RouterProvider, createMemoryHistory, createRouter } from "@tanstack/react-router";

import { routeTree } from "@/routeTree.gen";
import { TestProviders } from "@/__tests__/renderWithProviders";

async function renderApp() {
  const router = createRouter({ routeTree, history: createMemoryHistory() });
  await router.load();
  render(
    <TestProviders>
      <RouterProvider router={router} />
    </TestProviders>,
  );
  return router;
}

describe("/about route", () => {
  it("links the GitHub icon to the smtsh/tdhls repository", async () => {
    const router = await renderApp();
    await router.navigate({ to: "/about" });

    expect(screen.getByRole("link", { name: "GitHub repository" })).toHaveAttribute(
      "href",
      "https://github.com/smtsh/tdhls",
    );
  });
});

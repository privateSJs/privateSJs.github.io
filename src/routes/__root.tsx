import { Outlet, createRootRoute, useRouterState } from "@tanstack/react-router";

import { Footer } from "../components/layout/Footer.tsx";
import { Header } from "../components/layout/Header.tsx";

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  // The start page is a full-screen board, so it hides the footer.
  const isStartPage = pathname === "/";

  return (
    <>
      <Header />
      <main className="page">
        <Outlet />
      </main>
      {!isStartPage && <Footer />}
    </>
  );
}

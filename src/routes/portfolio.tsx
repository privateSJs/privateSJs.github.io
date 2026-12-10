import { createFileRoute } from "@tanstack/react-router";

import { Portfolio } from "../features/portfolio/index.ts";

export const Route = createFileRoute("/portfolio")({
  component: Portfolio,
});

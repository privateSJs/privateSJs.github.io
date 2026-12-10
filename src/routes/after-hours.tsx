import { createFileRoute } from "@tanstack/react-router";

import { AfterHours } from "../features/after-hours/index.ts";

export const Route = createFileRoute("/after-hours")({
  component: AfterHours,
});

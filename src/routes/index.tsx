import { createFileRoute } from "@tanstack/react-router";

import { Start } from "../features/start/index.ts";

export const Route = createFileRoute("/")({
  component: Start,
});

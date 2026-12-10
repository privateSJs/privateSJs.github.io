import { createFileRoute } from "@tanstack/react-router";

import { Contact } from "../features/contact/index.ts";

export const Route = createFileRoute("/contact")({
  component: Contact,
});

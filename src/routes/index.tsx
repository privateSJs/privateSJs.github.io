import { createFileRoute } from "@tanstack/react-router";

import { About } from "../features/about/index.ts";
import { AiWorkflow } from "../features/ai-workflow/index.ts";
import { Contact } from "../features/contact/index.ts";
import { Experience } from "../features/experience/index.ts";
import { Hero } from "../features/hero/index.ts";
import { Projects } from "../features/projects/index.ts";
import { Skills } from "../features/skills/index.ts";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <AiWorkflow />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
    </>
  );
}

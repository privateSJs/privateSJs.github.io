import { useTranslation } from "react-i18next";

import { Section } from "../../../components/ui/Section.tsx";
import { labProjects, workProjects } from "../../../content/projects.ts";
import { ProjectCard } from "./ProjectCard.tsx";

export function Projects() {
  const { t } = useTranslation();

  return (
    <Section id="projects" eyebrow={t("projects.eyebrow")} title={t("projects.title")}>
      <div className="space-y-16">
        <div>
          <h3 className="text-xl font-semibold">{t("projects.workTitle")}</h3>
          <p className="mt-1 text-muted">{t("projects.workNote")}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {workProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold">{t("projects.labTitle")}</h3>
          <p className="mt-1 text-muted">{t("projects.labNote")}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {labProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

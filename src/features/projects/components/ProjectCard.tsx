import { ExternalLink } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Tag } from "../../../components/ui/Tag.tsx";
import type { Project, ProjectStatus } from "../../../content/projects.ts";

const STATUS_STYLES: Record<ProjectStatus, string> = {
  done: "bg-ok/10 text-ok",
  inProgress: "bg-human/10 text-human",
  planned: "bg-raised text-muted",
};

type Props = {
  project: Project;
};

export function ProjectCard({ project }: Props) {
  const { t } = useTranslation();

  return (
    <article className="group flex flex-col rounded-xl border border-line bg-surface p-6 transition-colors hover:border-signal/40">
      <div className="flex items-start justify-between gap-4">
        <h4 className="text-lg font-semibold">{t(`projects.items.${project.id}.title`)}</h4>
        <span
          className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-xs ${STATUS_STYLES[project.status]}`}
        >
          {t(`projects.status.${project.status}`)}
        </span>
      </div>
      <p className="mt-3 flex-1 leading-relaxed text-muted">
        {t(`projects.items.${project.id}.description`)}
      </p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </ul>
      {project.repoUrl && (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-2 text-sm text-signal hover:underline"
        >
          <ExternalLink className="size-4" />
          GitHub
        </a>
      )}
    </article>
  );
}

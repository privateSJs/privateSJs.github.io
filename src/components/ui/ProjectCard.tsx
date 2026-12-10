import { ExternalLink } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import type { PointerEvent } from "react";
import { useTranslation } from "react-i18next";

import { Tag } from "./Tag.tsx";
import type { Project, ProjectStatus } from "../../content/projects.ts";

const STATUS_STYLES: Record<ProjectStatus, string> = {
  done: "bg-ok/10 text-ok",
  inProgress: "bg-human/10 text-human",
  planned: "bg-raised text-muted",
};
const MAX_TILT_DEG = 8;

type Props = {
  project: Project;
};

/** A project card that tilts slightly towards the pointer. */
export function ProjectCard({ project }: Props) {
  const { t } = useTranslation();
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(pointerY, [0, 1], [MAX_TILT_DEG, -MAX_TILT_DEG]), {
    stiffness: 200,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(pointerX, [0, 1], [-MAX_TILT_DEG, MAX_TILT_DEG]), {
    stiffness: 200,
    damping: 18,
  });
  const description = t(`projects.items.${project.id}.description`);

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width);
    pointerY.set((event.clientY - rect.top) / rect.height);
  }

  function handlePointerLeave() {
    pointerX.set(0.5);
    pointerY.set(0.5);
  }

  return (
    <motion.article
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-signal/50"
    >
      <div className="flex items-start justify-between gap-4">
        <h4 className="text-lg font-semibold">{t(`projects.items.${project.id}.title`)}</h4>
        <span
          className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-xs ${STATUS_STYLES[project.status]}`}
        >
          {t(`projects.status.${project.status}`)}
        </span>
      </div>
      {description && <p className="mt-3 leading-relaxed text-muted">{description}</p>}
      {project.tags.length > 0 && (
        <ul className="mt-auto flex flex-wrap gap-2 pt-5">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </ul>
      )}
      {project.repoUrl && (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-2 text-sm text-signal hover:underline"
        >
          GitHub
          <ExternalLink className="size-4" />
        </a>
      )}
    </motion.article>
  );
}

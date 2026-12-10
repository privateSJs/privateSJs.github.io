import { Award, GraduationCap, Wrench } from "lucide-react";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";

import { Section } from "../../../components/ui/Section.tsx";
import { Tag } from "../../../components/ui/Tag.tsx";
import { ProjectCard } from "../../../components/ui/ProjectCard.tsx";
import { cvProjects, labProjects } from "../../../content/projects.ts";
import { TOOLBOX_GROUPS } from "../../../content/toolbox.ts";
import { Timeline } from "./Timeline.tsx";

export function Portfolio() {
  const { t } = useTranslation();
  const education = t("portfolio.education", { returnObjects: true });
  const certificates = t("portfolio.certificates", { returnObjects: true });

  return (
    <Section id="portfolio" eyebrow={t("portfolio.eyebrow")} title={t("portfolio.title")}>
      <div className="grid gap-16 lg:grid-cols-[1fr_360px]">
        <div>
          <h3 className="mb-8 font-mono text-sm text-faint">{t("portfolio.jobsTitle")}</h3>
          <Timeline />
        </div>

        <aside className="space-y-5">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <h3 className="flex items-center gap-2 font-semibold">
              <GraduationCap className="size-5 text-signal" />
              {t("portfolio.educationTitle")}
            </h3>
            <ul className="mt-3 space-y-2 text-muted">
              {education.map((entry) => (
                <li key={entry} className="leading-relaxed">
                  {entry}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6">
            <h3 className="flex items-center gap-2 font-semibold">
              <Award className="size-5 text-signal" />
              {t("portfolio.certificatesTitle")}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {certificates.map((certificate) => (
                <Tag key={certificate}>{certificate}</Tag>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6">
            <h3 className="flex items-center gap-2 font-semibold">
              <Wrench className="size-5 text-signal" />
              {t("portfolio.toolboxTitle")}
            </h3>
            <div className="mt-4 space-y-4">
              {TOOLBOX_GROUPS.map((groupId) => (
                <div key={groupId}>
                  <p className="mb-2 font-mono text-xs text-faint">
                    {t(`portfolio.toolbox.${groupId}.title`)}
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {t(`portfolio.toolbox.${groupId}.items`, { returnObjects: true }).map(
                      (item) => (
                        <Tag key={item}>{item}</Tag>
                      ),
                    )}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <div className="mt-24">
        <h3 className="mb-8 font-mono text-sm text-faint">{t("portfolio.projectsTitle")}</h3>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[...cvProjects, ...labProjects].map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
              className="h-full"
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

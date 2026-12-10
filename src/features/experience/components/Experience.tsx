import { Award, GraduationCap } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Section } from "../../../components/ui/Section.tsx";
import { Tag } from "../../../components/ui/Tag.tsx";

export function Experience() {
  const { t } = useTranslation();
  const jobs = t("experience.items", { returnObjects: true });
  const certificates = t("experience.certificates", { returnObjects: true });

  return (
    <Section id="experience" eyebrow={t("experience.eyebrow")} title={t("experience.title")}>
      <div className="grid gap-16 lg:grid-cols-[1fr_320px]">
        <ol className="relative space-y-12 border-l border-line pl-8">
          {jobs.map((job) => (
            <li key={`${job.company}-${job.period}`} className="relative">
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[37px] size-3 rounded-full border-2 border-signal bg-canvas"
              />
              <p className="font-mono text-sm text-faint">{job.period}</p>
              <h3 className="mt-1 text-xl font-semibold">{job.role}</h3>
              <p className="text-signal">{job.company}</p>
              <ul className="mt-4 space-y-2 text-muted">
                {job.points.map((point) => (
                  <li key={point} className="leading-relaxed">
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <aside className="space-y-6">
          <div className="rounded-xl border border-line bg-surface p-6">
            <h3 className="flex items-center gap-2 font-semibold">
              <GraduationCap className="size-5 text-signal" />
              {t("experience.educationTitle")}
            </h3>
            <p className="mt-3 leading-relaxed text-muted">{t("experience.education")}</p>
          </div>
          <div className="rounded-xl border border-line bg-surface p-6">
            <h3 className="flex items-center gap-2 font-semibold">
              <Award className="size-5 text-signal" />
              {t("experience.certificatesTitle")}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {certificates.map((certificate) => (
                <Tag key={certificate}>{certificate}</Tag>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </Section>
  );
}

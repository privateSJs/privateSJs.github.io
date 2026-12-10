import { useTranslation } from "react-i18next";

import { Section } from "../../../components/ui/Section.tsx";
import { profile } from "../../../content/profile.ts";

export function About() {
  const { t } = useTranslation();
  const paragraphs = t("about.paragraphs", { returnObjects: true });

  return (
    <Section id="about" eyebrow={t("about.eyebrow")} title={t("about.title")}>
      <div className="grid items-start gap-12 md:grid-cols-[280px_1fr]">
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-2xl border border-signal/20"
          />
          <img
            src={profile.photo}
            alt={profile.name}
            className="relative aspect-[4/5] w-full rounded-xl object-cover grayscale-[30%]"
          />
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-muted">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </Section>
  );
}

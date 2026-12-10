import { motion } from "motion/react";
import { useTranslation } from "react-i18next";

import { Section } from "../../../components/ui/Section.tsx";
import { aboutPhotos } from "../../../content/photos.ts";
import { PhotoSlideshow } from "./PhotoSlideshow.tsx";

export function About() {
  const { t } = useTranslation();
  const paragraphs = t("about.paragraphs", { returnObjects: true });

  return (
    <Section id="about" eyebrow={t("about.eyebrow")} title={t("about.title")}>
      <div className="grid items-start gap-14 lg:grid-cols-[1fr_400px]">
        <div className="space-y-6 text-lg leading-relaxed text-muted">
          {paragraphs.map((paragraph, index) => (
            <motion.p
              key={paragraph}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className={index === 0 ? "text-xl text-ink" : undefined}
            >
              {paragraph}
            </motion.p>
          ))}
        </div>
        <div className="mx-auto w-full max-w-sm lg:sticky lg:top-24">
          <p className="mb-4 font-mono text-sm text-faint">{t("about.photosTitle")}</p>
          <PhotoSlideshow photos={aboutPhotos} />
        </div>
      </div>
    </Section>
  );
}

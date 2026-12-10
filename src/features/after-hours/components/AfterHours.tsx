import { Sparkles, FlaskConical } from "lucide-react";
import { motion } from "motion/react";
import { Suspense, lazy } from "react";
import { useTranslation } from "react-i18next";

import { Section } from "../../../components/ui/Section.tsx";
import { Football } from "./Football.tsx";

// Imported straight from its file (not the pcb index) so Three.js lands in its own chunk
// and only downloads when someone opens this page.
const PcbScene3d = lazy(() =>
  import("../../pcb/components/PcbScene3d.tsx").then((module) => ({ default: module.PcbScene3d })),
);

export function AfterHours() {
  const { t } = useTranslation();
  const aiPoints = t("afterHours.ai.points", { returnObjects: true });

  return (
    <Section id="after-hours" eyebrow={t("afterHours.eyebrow")} title={t("afterHours.title")}>
      <p className="max-w-2xl text-lg leading-relaxed text-muted">{t("afterHours.lead")}</p>

      <div className="mt-14 space-y-20">
        <Football />

        <div>
          {/* On phones the text sits under the board; from md up it floats over the board's bottom edge. */}
          <div className="relative overflow-hidden rounded-3xl border border-line bg-canvas">
            <div className="relative h-64 md:h-[440px]">
              <Suspense fallback={null}>
                <PcbScene3d />
              </Suspense>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas via-transparent to-transparent md:via-canvas/40" />
              <p className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full border border-line bg-canvas/70 px-3 py-1 font-mono text-xs text-signal backdrop-blur md:top-5 md:left-10">
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 animate-pulse rounded-full bg-signal"
                />
                {t("afterHours.lab.experiment")}
                <span className="hidden text-faint md:inline">
                  · {t("afterHours.lab.experimentHint")}
                </span>
              </p>
            </div>
            <div className="pointer-events-none px-6 pb-6 md:absolute md:inset-x-0 md:bottom-0 md:p-10">
              <h3 className="flex items-center gap-3 text-3xl font-semibold md:text-4xl">
                <FlaskConical className="size-7 text-signal" />
                {t("afterHours.lab.title")}
              </h3>
              <p className="mt-3 max-w-2xl text-lg text-muted">{t("afterHours.lab.lead")}</p>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-signal/30 bg-gradient-to-br from-signal/10 via-surface to-surface p-8 md:p-12">
          <Sparkles
            aria-hidden="true"
            className="absolute -top-6 -right-6 size-40 text-signal/10"
          />
          <h3 className="flex items-center gap-3 text-3xl font-semibold">
            <Sparkles className="size-7 text-signal" />
            {t("afterHours.ai.title")}
          </h3>
          <p className="mt-3 max-w-2xl text-lg text-ink">{t("afterHours.ai.lead")}</p>
          <ul className="mt-6 space-y-3">
            {aiPoints.map((point, index) => (
              <motion.li
                key={point}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + index * 0.12 }}
                className="flex gap-3 text-muted"
              >
                <span
                  aria-hidden="true"
                  className="mt-2.5 size-1.5 shrink-0 rounded-full bg-signal"
                />
                {point}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

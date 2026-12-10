import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";

import { AgentTerminal } from "./AgentTerminal.tsx";

export function Hero() {
  const { t } = useTranslation();
  const stats = t("hero.stats", { returnObjects: true });

  return (
    <section id="top" className="relative overflow-hidden pt-16">
      <div aria-hidden="true" className="scope-grid absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 size-[640px] -translate-x-1/2 rounded-full bg-signal/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 md:py-28 lg:grid-cols-[1.1fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="font-mono text-sm text-signal">{t("hero.eyebrow")}</p>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {t("hero.titleStart")}{" "}
            <span className="bg-gradient-to-r from-signal to-ok bg-clip-text text-transparent">
              {t("hero.titleAccent")}
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{t("hero.lead")}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3 font-medium text-canvas transition-opacity hover:opacity-90"
            >
              {t("hero.primaryCta")}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#projects"
              className="rounded-full border border-line px-6 py-3 font-medium text-ink transition-colors hover:border-muted"
            >
              {t("hero.secondaryCta")}
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          <AgentTerminal />
        </motion.div>
      </div>

      <dl className="relative mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden border-y border-line bg-line md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col gap-1 bg-canvas px-6 py-6">
            <dt className="text-sm text-muted">{stat.label}</dt>
            <dd className="order-first font-mono text-2xl font-semibold text-ink">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

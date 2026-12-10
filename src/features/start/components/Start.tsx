import { Link } from "@tanstack/react-router";
import { ArrowRight, MousePointerClick } from "lucide-react";
import { motion, type Variants } from "motion/react";
import { useTranslation } from "react-i18next";

import { PcbCanvas } from "../../pcb/index.ts";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Start() {
  const { t } = useTranslation();

  return (
    <section className="relative h-dvh overflow-hidden">
      <PcbCanvas className="absolute inset-0 size-full" />
      {/* Darkens the board behind the text so it stays easy to read. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-canvas via-canvas/80 to-transparent"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="pointer-events-none relative mx-auto flex h-full max-w-6xl flex-col justify-center px-6 pt-16"
      >
        <motion.p variants={item} className="font-mono text-lg text-signal">
          {t("start.greeting")}
        </motion.p>
        <motion.h1
          variants={item}
          className="mt-2 text-7xl font-semibold tracking-tight sm:text-8xl lg:text-9xl"
        >
          {t("start.name")}
          <span className="text-signal">.</span>
        </motion.h1>
        <motion.p variants={item} className="mt-6 max-w-xl text-xl text-ink">
          {t("start.role")}
        </motion.p>
        <motion.blockquote
          variants={item}
          className="mt-6 max-w-xl border-l-2 border-signal/50 pl-4 text-lg leading-relaxed text-muted italic"
        >
          {t("start.motto")}
        </motion.blockquote>

        <motion.div variants={item} className="pointer-events-auto mt-10 flex flex-wrap gap-3">
          <Link
            to="/after-hours"
            className="group inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3 font-medium text-canvas transition-transform hover:scale-[1.03]"
          >
            {t("start.primaryCta")}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to="/contact"
            className="rounded-full border border-line bg-canvas/60 px-6 py-3 font-medium backdrop-blur transition-colors hover:border-signal hover:text-signal"
          >
            {t("start.secondaryCta")}
          </Link>
        </motion.div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="pointer-events-none absolute inset-x-0 bottom-6 flex items-center justify-center gap-2 px-6 text-center font-mono text-xs text-faint"
      >
        <MousePointerClick className="size-4 shrink-0" />
        {t("start.hint")}
      </motion.p>
    </section>
  );
}

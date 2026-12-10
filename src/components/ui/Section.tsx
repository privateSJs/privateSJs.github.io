import { motion } from "motion/react";
import type { ReactNode } from "react";

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
};

/** A page section with a small label, a heading and a fade-in when it scrolls into view. */
export function Section({ id, eyebrow, title, children }: Props) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <p className="font-mono text-sm tracking-wide text-signal">{eyebrow}</p>
        <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-balance md:text-4xl">
          {title}
        </h2>
        <div className="mt-12">{children}</div>
      </motion.div>
    </section>
  );
}

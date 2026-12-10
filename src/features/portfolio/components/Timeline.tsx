import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { useTranslation } from "react-i18next";

/** Jobs on a vertical line that draws itself as you scroll down. */
export function Timeline() {
  const { t } = useTranslation();
  const jobs = t("portfolio.jobs", { returnObjects: true });
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 80%", "end 60%"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <ol ref={listRef} className="relative space-y-14 pl-10">
      <span aria-hidden="true" className="absolute top-2 bottom-2 left-[7px] w-px bg-line" />
      <motion.span
        aria-hidden="true"
        style={{ scaleY: lineScale }}
        className="absolute top-2 bottom-2 left-[7px] w-px origin-top bg-signal shadow-[0_0_12px] shadow-signal"
      />
      {jobs.map((job) => (
        <motion.li
          key={`${job.company}-${job.role}`}
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative"
        >
          <span
            aria-hidden="true"
            className="absolute top-1.5 -left-10 size-[15px] rounded-full border-2 border-signal bg-canvas"
          />
          <p className="font-mono text-sm text-faint">{job.period}</p>
          <h3 className="mt-1 text-2xl font-semibold">{job.role}</h3>
          <p className="text-signal">{job.company}</p>
          <ul className="mt-4 space-y-2 text-muted">
            {job.points.map((point) => (
              <li key={point} className="leading-relaxed">
                {point}
              </li>
            ))}
          </ul>
        </motion.li>
      ))}
    </ol>
  );
}

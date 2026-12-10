import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const LINE_DELAY_MS = 900;

type LineStyle = { prefix: string; className: string };

// Each line kind in the translation file gets its own prefix and colour.
const LINE_STYLES: Record<string, LineStyle> = {
  prompt: { prefix: "❯", className: "text-ink" },
  ai: { prefix: "●", className: "text-signal" },
  human: { prefix: "◆", className: "text-human" },
  ok: { prefix: "✓", className: "text-ok" },
};
const FALLBACK_STYLE: LineStyle = { prefix: " ", className: "text-muted" };

/** A fake Claude Code session that types itself out, showing how I split work with an AI agent. */
export function AgentTerminal() {
  const { t } = useTranslation();
  const lines = t("terminal.lines", { returnObjects: true });
  const prefersReducedMotion = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState(prefersReducedMotion ? lines.length : 1);

  useEffect(() => {
    if (visibleCount >= lines.length) return;
    const timer = setTimeout(() => setVisibleCount(visibleCount + 1), LINE_DELAY_MS);
    return () => clearTimeout(timer);
  }, [visibleCount, lines.length]);

  const isTyping = visibleCount < lines.length;

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface/90 shadow-2xl shadow-signal/5 backdrop-blur">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-3 rounded-full bg-line" />
        <span className="size-3 rounded-full bg-line" />
        <span className="size-3 rounded-full bg-line" />
        <span className="ml-3 truncate font-mono text-xs text-faint">{t("terminal.title")}</span>
      </div>

      <ol
        className="min-h-72 space-y-2.5 p-5 font-mono text-[13px] leading-relaxed"
        aria-live="polite"
      >
        {lines.slice(0, visibleCount).map((line, index) => {
          const style = LINE_STYLES[line.kind] ?? FALLBACK_STYLE;
          return (
            <motion.li
              key={`${index}-${line.text}`}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25 }}
              className={`flex gap-3 ${style.className}`}
            >
              <span aria-hidden="true" className="shrink-0">
                {style.prefix}
              </span>
              <span>{line.text}</span>
            </motion.li>
          );
        })}
        {isTyping && <li aria-hidden="true" className="h-4 w-2 animate-blink bg-signal" />}
      </ol>

      <div className="flex gap-5 border-t border-line px-5 py-3 font-mono text-xs text-faint">
        <span>
          <span className="text-human">◆</span> {t("terminal.legendHuman")}
        </span>
        <span>
          <span className="text-signal">●</span> {t("terminal.legendAi")}
        </span>
      </div>
    </div>
  );
}

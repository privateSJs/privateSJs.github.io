import { Bot, Sparkles, User } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Section } from "../../../components/ui/Section.tsx";

export function AiWorkflow() {
  const { t } = useTranslation();
  const steps = t("ai.steps", { returnObjects: true });

  return (
    <Section id="ai" eyebrow={t("ai.eyebrow")} title={t("ai.title")}>
      <p className="max-w-3xl text-lg leading-relaxed text-muted">{t("ai.lead")}</p>

      <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => {
          const isHuman = step.owner === "human";
          return (
            <li
              key={step.title}
              className={`relative rounded-xl border bg-surface p-6 ${
                isHuman ? "border-human/30" : "border-signal/30"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm text-faint">0{index + 1}</span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-xs ${
                    isHuman ? "bg-human/10 text-human" : "bg-signal/10 text-signal"
                  }`}
                >
                  {isHuman ? <User className="size-3.5" /> : <Bot className="size-3.5" />}
                  {isHuman ? t("ai.ownerHuman") : t("ai.ownerAi")}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
            </li>
          );
        })}
      </ol>

      <p className="mt-8 inline-flex items-center gap-2 rounded-lg border border-line bg-raised px-4 py-3 text-sm text-muted">
        <Sparkles className="size-4 shrink-0 text-signal" />
        {t("ai.note")}
      </p>
    </Section>
  );
}

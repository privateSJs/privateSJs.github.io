import { useTranslation } from "react-i18next";

import { Section } from "../../../components/ui/Section.tsx";
import { Tag } from "../../../components/ui/Tag.tsx";
import { skillGroups } from "../../../content/skills.ts";

export function Skills() {
  const { t } = useTranslation();

  return (
    <Section id="skills" eyebrow={t("skills.eyebrow")} title={t("skills.title")}>
      <div className="grid gap-4 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.id} className="rounded-xl border border-line bg-surface p-6">
            <h3 className="font-semibold">{t(`skills.groups.${group.id}`)}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <Tag key={item}>{item}</Tag>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

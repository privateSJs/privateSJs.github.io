import { ExternalLink } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Section } from "../../../components/ui/Section.tsx";
import { profile } from "../../../content/profile.ts";
import { ContactForm } from "./ContactForm.tsx";

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: profile.links.linkedin },
  { label: "GitHub", href: profile.links.github },
] as const;

export function Contact() {
  const { t } = useTranslation();

  return (
    <Section id="contact" eyebrow={t("contact.eyebrow")} title={t("contact.title")}>
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <p className="text-lg leading-relaxed text-muted">{t("contact.lead")}</p>
          <p className="mt-8 text-sm text-faint">{t("contact.or")}</p>
          <ul className="mt-3 flex flex-wrap gap-3">
            {SOCIAL_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-signal hover:text-signal"
                >
                  {link.label}
                  <ExternalLink className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}

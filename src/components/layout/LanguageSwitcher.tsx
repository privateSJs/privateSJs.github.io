import { useTranslation } from "react-i18next";

import { LANGUAGES } from "../../app/i18n.ts";

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const current = i18n.resolvedLanguage;

  return (
    <fieldset className="flex rounded-full border border-line p-0.5 font-mono text-xs">
      <legend className="sr-only">{t("nav.language")}</legend>
      {LANGUAGES.map((language) => {
        const isActive = language === current;
        return (
          <button
            key={language}
            type="button"
            aria-pressed={isActive}
            onClick={() => void i18n.changeLanguage(language)}
            className={`rounded-full px-2.5 py-1 uppercase transition-colors focus-visible:ring-2 focus-visible:ring-signal focus-visible:outline-none ${
              isActive ? "bg-ink text-canvas" : "text-muted hover:text-ink"
            }`}
          >
            {language}
          </button>
        );
      })}
    </fieldset>
  );
}

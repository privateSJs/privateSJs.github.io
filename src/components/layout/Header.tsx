import { useTranslation } from "react-i18next";

import { profile } from "../../content/profile.ts";
import { LanguageSwitcher } from "./LanguageSwitcher.tsx";

const NAV_ITEMS = ["about", "ai", "experience", "projects"] as const;

export function Header() {
  const { t } = useTranslation();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-canvas/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-8 px-6">
        <a href="#top" className="flex items-center gap-3 font-medium">
          <span className="grid size-8 place-items-center rounded-md border border-signal/40 bg-signal/10 font-mono text-sm text-signal">
            {profile.initials}
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        <nav className="ml-auto hidden items-center gap-6 text-sm text-muted md:flex">
          {NAV_ITEMS.map((id) => (
            <a key={id} href={`#${id}`} className="transition-colors hover:text-ink">
              {t(`nav.${id}`)}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3 md:ml-0">
          <LanguageSwitcher />
          <a
            href="#contact"
            className="rounded-full bg-signal px-4 py-1.5 text-sm font-medium text-canvas transition-opacity hover:opacity-90"
          >
            {t("nav.cta")}
          </a>
        </div>
      </div>
    </header>
  );
}

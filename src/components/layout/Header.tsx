import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { NAV_ITEMS } from "../../content/navigation.ts";
import { profile } from "../../content/profile.ts";
import { LanguageSwitcher } from "./LanguageSwitcher.tsx";
import { MobileMenu } from "./MobileMenu.tsx";

export function Header() {
  const { t } = useTranslation();

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-canvas/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-6">
        <Link to="/" className="flex items-center gap-3 font-medium">
          <span className="grid size-8 place-items-center rounded-md border border-signal/40 bg-signal/10 font-mono text-sm text-signal">
            {profile.initials}
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </Link>

        <nav className="ml-auto hidden items-center gap-1 text-sm md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              className="relative rounded-full px-3 py-1.5 text-muted transition-colors hover:text-ink data-[status=active]:bg-raised data-[status=active]:text-ink"
            >
              {t(`nav.${item.labelKey}`)}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <LanguageSwitcher />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

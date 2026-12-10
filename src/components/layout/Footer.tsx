import { useTranslation } from "react-i18next";

const YEAR = new Date().getFullYear();

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-faint sm:flex-row sm:justify-between">
        <p>
          © {YEAR} {t("footer.rights")}
        </p>
        <p className="font-mono">{t("footer.builtWith")}</p>
      </div>
    </footer>
  );
}

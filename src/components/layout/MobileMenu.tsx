import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { NAV_ITEMS } from "../../content/navigation.ts";

/** Full-screen menu for phones. Closes when a link is clicked and on Escape. */
export function MobileMenu() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    if (!isOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-label={isOpen ? t("nav.closeMenu") : t("nav.openMenu")}
        onClick={() => setIsOpen(!isOpen)}
        className="relative z-50 grid size-10 place-items-center rounded-full border border-line text-ink"
      >
        {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 32px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 32px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 32px)" }}
            transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-center gap-2 bg-canvas px-8"
          >
            {NAV_ITEMS.map((item, index) => (
              <motion.div
                key={item.to}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + index * 0.06 }}
              >
                <Link
                  to={item.to}
                  activeOptions={{ exact: true }}
                  onClick={() => setIsOpen(false)}
                  className="flex items-baseline gap-4 py-2 text-4xl font-semibold text-muted data-[status=active]:text-ink"
                >
                  <span className="font-mono text-sm text-signal">0{index + 1}</span>
                  {t(`nav.${item.labelKey}`)}
                </Link>
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}

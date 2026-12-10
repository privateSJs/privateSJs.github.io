import type en from "../locales/en/translation.json";

type NavKey = Exclude<keyof (typeof en)["nav"], "cta" | "language" | "openMenu" | "closeMenu">;

export type NavItem = {
  to: "/" | "/about" | "/after-hours" | "/portfolio" | "/contact";
  labelKey: NavKey;
};

export const NAV_ITEMS: NavItem[] = [
  { to: "/", labelKey: "home" },
  { to: "/about", labelKey: "about" },
  { to: "/after-hours", labelKey: "afterHours" },
  { to: "/portfolio", labelKey: "portfolio" },
  { to: "/contact", labelKey: "contact" },
];

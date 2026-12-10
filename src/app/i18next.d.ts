import "i18next";

import type en from "../locales/en/translation.json";

// Gives `t()` typed keys and typed `returnObjects` results, using English as the source of truth.
declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "translation";
    resources: { translation: typeof en };
  }
}

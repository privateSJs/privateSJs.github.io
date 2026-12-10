import type en from "../locales/en/translation.json";

export type ToolboxGroupId = keyof (typeof en)["portfolio"]["toolbox"];

// Group titles and items live in the locale files, because some items need translating.
export const TOOLBOX_GROUPS: ToolboxGroupId[] = ["automation", "software", "testing", "ai"];

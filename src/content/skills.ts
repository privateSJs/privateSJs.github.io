import type en from "../locales/en/translation.json";

export type SkillGroupId = keyof (typeof en)["skills"]["groups"];

// Tool names are proper nouns, so they are the same in every language.
export const skillGroups: { id: SkillGroupId; items: string[] }[] = [
  { id: "testing", items: ["pytest", "Behave / BDD", "ISTQB", "Test design", "Jenkins"] },
  { id: "hardware", items: ["PLC", "Industrial robots", "Radio protocols", "Lab instruments"] },
  { id: "software", items: ["Python", "TypeScript", "React", "Go", "Lua", "Docker", "Git"] },
  { id: "ai", items: ["Claude Code", "AI agents", "Custom skills", "Prompt design"] },
];

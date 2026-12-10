import type en from "../locales/en/translation.json";

export type ProjectId = keyof (typeof en)["projects"]["items"];
export type ProjectStatus = keyof (typeof en)["projects"]["status"];

export type Project = {
  /** Key under `projects.items` in the locale files. An empty `description` there means "no description yet". */
  id: ProjectId;
  status: ProjectStatus;
  tags: string[];
  repoUrl?: string;
};

// To add a project: one line here, plus a title (and optionally a description) in both locale files.
export const labProjects: Project[] = [
  { id: "homeAssistant", status: "inProgress", tags: ["Home Assistant"] },
  { id: "tiaMcp", status: "planned", tags: ["Siemens", "TIA Openness", "MCP"] },
  { id: "plcTesting", status: "planned", tags: ["PLC", "pytest", "Python"] },
  { id: "homeLabSdk", status: "planned", tags: ["Python", "SDK"] },
  { id: "levitatingLamp", status: "planned", tags: [] },
];

// Projects from my CV. Titles only for now, details and media come later.
export const cvProjects: Project[] = [
  { id: "ioHomecontrol", status: "done", tags: ["Python", "io-homecontrol"] },
  { id: "hwSensitivity", status: "done", tags: ["Python", "pytest"] },
  { id: "evbBdd", status: "done", tags: ["Python", "Behave", "BDD"] },
  { id: "motorValidation", status: "done", tags: [] },
];

import type en from "../locales/en/translation.json";

export type ProjectId = keyof (typeof en)["projects"]["items"];
export type ProjectStatus = keyof (typeof en)["projects"]["status"];

export type Project = {
  id: ProjectId;
  status: ProjectStatus;
  tags: string[];
  repoUrl?: string;
};

export const workProjects: Project[] = [
  { id: "ioHomecontrol", status: "done", tags: ["Python", "Protocols", "Simulation"] },
  { id: "hwSensitivity", status: "done", tags: ["Python", "pytest", "Measurements"] },
  { id: "evbBdd", status: "done", tags: ["Python", "Behave", "BDD"] },
  { id: "motorValidation", status: "inProgress", tags: ["Validation", "Hardware"] },
];

export const labProjects: Project[] = [
  { id: "homeLabSdk", status: "inProgress", tags: ["Python", "uv", "SDK"] },
  { id: "homeAutomation", status: "planned", tags: ["Home Assistant", "AI agents"] },
  { id: "levitatingLamp", status: "planned", tags: ["Electronics", "Control loop", "3D print"] },
];

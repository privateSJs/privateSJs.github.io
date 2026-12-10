import { describe, expect, it } from "vitest";

import en from "./en/translation.json";
import pl from "./pl/translation.json";

/** Lists every key path in a translation file, e.g. "hero.stats.0.value". */
function keyPaths(value: unknown, prefix = ""): string[] {
  if (typeof value !== "object" || value === null) return [prefix];
  return Object.entries(value).flatMap(([key, child]) =>
    keyPaths(child, prefix ? `${prefix}.${key}` : key),
  );
}

describe("translations", () => {
  it("Polish has exactly the same keys as English", () => {
    expect(keyPaths(pl).sort()).toEqual(keyPaths(en).sort());
  });
});

import { describe, expect, it } from "vitest";

import { generateBoard, pointAlong } from "./board.ts";

const OPTIONS = { width: 1200, height: 800, seed: 42, grid: 24 };

describe("generateBoard", () => {
  it("gives the same board for the same seed", () => {
    expect(generateBoard(OPTIONS)).toEqual(generateBoard(OPTIONS));
  });

  it("gives a different board for a different seed", () => {
    expect(generateBoard({ ...OPTIONS, seed: 7 })).not.toEqual(generateBoard(OPTIONS));
  });

  it("keeps every point inside the board", () => {
    for (const trace of generateBoard(OPTIONS).traces) {
      for (const point of trace.points) {
        expect(point.x).toBeGreaterThanOrEqual(0);
        expect(point.x).toBeLessThanOrEqual(OPTIONS.width);
        expect(point.y).toBeGreaterThanOrEqual(0);
        expect(point.y).toBeLessThanOrEqual(OPTIONS.height);
      }
    }
  });

  it("only uses horizontal, vertical and 45 degree segments", () => {
    for (const trace of generateBoard(OPTIONS).traces) {
      for (let i = 1; i < trace.points.length; i++) {
        const dx = Math.abs(trace.points[i]!.x - trace.points[i - 1]!.x);
        const dy = Math.abs(trace.points[i]!.y - trace.points[i - 1]!.y);
        expect(dx === 0 || dy === 0 || dx === dy).toBe(true);
      }
    }
  });

  it("fills a bigger board with more traces", () => {
    const small = generateBoard({ ...OPTIONS, width: 400, height: 300 });
    expect(generateBoard(OPTIONS).traces.length).toBeGreaterThan(small.traces.length);
  });
});

describe("pointAlong", () => {
  const trace = generateBoard(OPTIONS).traces[0]!;

  it("starts at the first point and ends at the last one", () => {
    expect(pointAlong(trace, 0)).toEqual(trace.points[0]);
    expect(pointAlong(trace, 1)).toEqual(trace.points[trace.points.length - 1]);
  });

  it("lands halfway along a straight two-point trace", () => {
    const straight = {
      points: [
        { x: 0, y: 0 },
        { x: 100, y: 0 },
      ],
      length: 100,
      accent: "signal" as const,
    };
    expect(pointAlong(straight, 0.5)).toEqual({ x: 50, y: 0 });
  });
});

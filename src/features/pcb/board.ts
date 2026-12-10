export type Point = { x: number; y: number };

export type Trace = {
  points: Point[];
  /** Total length in pixels, so pulses can move at the same speed on every trace. */
  length: number;
  /** Most traces use the brand colour; a few use the second accent. */
  accent: "signal" | "human";
};

export type Board = { traces: Trace[] };

export type BoardOptions = {
  width: number;
  height: number;
  seed: number;
  /** Every point snaps to this grid, in pixels. */
  grid: number;
};

/** About one trace per this many square pixels. */
const AREA_PER_TRACE = 9000;
const MIN_SEGMENTS = 2;
const MAX_SEGMENTS = 5;
const MAX_STEP_IN_CELLS = 6;
/** Every n-th trace gets the second accent colour. */
const HUMAN_ACCENT_EVERY = 9;

// Unit directions: right, left, down, up and the four diagonals (45°, like on a real PCB).
const DIRECTIONS: Point[] = [
  { x: 1, y: 0 },
  { x: -1, y: 0 },
  { x: 0, y: 1 },
  { x: 0, y: -1 },
  { x: 1, y: 1 },
  { x: 1, y: -1 },
  { x: -1, y: 1 },
  { x: -1, y: -1 },
];

/** A small deterministic random generator (LCG), so a given seed always draws the same board. */
function createRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function isInside(point: Point, width: number, height: number): boolean {
  return point.x >= 0 && point.x <= width && point.y >= 0 && point.y <= height;
}

function distance(a: Point, b: Point): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

/**
 * Generates PCB-like traces that fill a board of the given size.
 *
 * Each trace starts on a random grid point and takes a few straight steps in one of eight
 * directions. A step that would leave the board is skipped, so traces never get cut at the edge.
 */
export function generateBoard({ width, height, seed, grid }: BoardOptions): Board {
  const random = createRandom(seed);
  const columns = Math.floor(width / grid);
  const rows = Math.floor(height / grid);
  const traceCount = Math.max(1, Math.round((width * height) / AREA_PER_TRACE));
  const traces: Trace[] = [];

  for (let index = 0; index < traceCount; index++) {
    let current: Point = {
      x: Math.floor(random() * (columns + 1)) * grid,
      y: Math.floor(random() * (rows + 1)) * grid,
    };
    const points: Point[] = [current];
    const segmentCount = MIN_SEGMENTS + Math.floor(random() * (MAX_SEGMENTS - MIN_SEGMENTS + 1));

    for (let segment = 0; segment < segmentCount; segment++) {
      const direction = DIRECTIONS[Math.floor(random() * DIRECTIONS.length)]!;
      const step = (1 + Math.floor(random() * MAX_STEP_IN_CELLS)) * grid;
      const next = { x: current.x + direction.x * step, y: current.y + direction.y * step };
      if (!isInside(next, width, height)) continue;
      points.push(next);
      current = next;
    }

    if (points.length < 2) continue;

    let length = 0;
    for (let i = 1; i < points.length; i++) {
      length += distance(points[i - 1]!, points[i]!);
    }
    traces.push({ points, length, accent: index % HUMAN_ACCENT_EVERY === 0 ? "human" : "signal" });
  }

  return { traces };
}

/** Returns the point at `progress` (0 = start, 1 = end) along a trace. */
export function pointAlong(trace: Trace, progress: number): Point {
  let remaining = progress * trace.length;
  for (let i = 1; i < trace.points.length; i++) {
    const start = trace.points[i - 1]!;
    const end = trace.points[i]!;
    const segmentLength = distance(start, end);
    if (remaining <= segmentLength) {
      const ratio = segmentLength === 0 ? 0 : remaining / segmentLength;
      return { x: start.x + (end.x - start.x) * ratio, y: start.y + (end.y - start.y) * ratio };
    }
    remaining -= segmentLength;
  }
  return trace.points[trace.points.length - 1]!;
}

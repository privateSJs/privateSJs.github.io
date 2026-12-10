import { useEffect, useRef } from "react";

import { generateBoard, pointAlong, type Board, type Point, type Trace } from "../board.ts";

const GRID_PX = 24;
const BOARD_SEED = 1996;
const POINTER_RADIUS_PX = 160;
const PULSE_SPEED_PX_PER_S = 170;
const AMBIENT_PULSES_PER_TRACE = 0.35;
const BURST_SIZE = 8;
const PAD_RADIUS_PX = 3;

type Pulse = {
  trace: Trace;
  progress: number;
  /** Burst pulses fade out after one run; ambient ones loop forever. */
  isBurst: boolean;
};

type Colors = { signal: string; human: string; line: string };

function readColors(element: HTMLElement): Colors {
  const style = getComputedStyle(element);
  return {
    signal: style.getPropertyValue("--color-signal").trim() || "#5eead4",
    human: style.getPropertyValue("--color-human").trim() || "#fbbf24",
    line: style.getPropertyValue("--color-line").trim() || "#232a34",
  };
}

function distanceToSegment(point: Point, start: Point, end: Point): number {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const lengthSquared = dx * dx + dy * dy;
  const t =
    lengthSquared === 0
      ? 0
      : Math.max(
          0,
          Math.min(1, ((point.x - start.x) * dx + (point.y - start.y) * dy) / lengthSquared),
        );
  return Math.hypot(point.x - (start.x + t * dx), point.y - (start.y + t * dy));
}

function distanceToTrace(point: Point, trace: Trace): number {
  let nearest = Infinity;
  for (let i = 1; i < trace.points.length; i++) {
    nearest = Math.min(nearest, distanceToSegment(point, trace.points[i - 1]!, trace.points[i]!));
  }
  return nearest;
}

function createAmbientPulses(board: Board): Pulse[] {
  const count = Math.round(board.traces.length * AMBIENT_PULSES_PER_TRACE);
  return Array.from({ length: count }, (_, index) => ({
    trace: board.traces[(index * 7) % board.traces.length]!,
    progress: (index * 0.173) % 1,
    isBurst: false,
  }));
}

type Props = {
  className?: string;
};

/**
 * A full-size canvas that draws a PCB: traces, pads and glowing signals running along them.
 *
 * Traces near the pointer light up, and a click or tap sends a burst of signals from the
 * traces closest to it. With reduced motion turned on it draws a single still frame.
 */
export function PcbCanvas({ className }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const colors = readColors(canvas);
    let board: Board = { traces: [] };
    let pulses: Pulse[] = [];
    let pointer: Point | null = null;
    let frameId = 0;
    let lastTime = performance.now();

    function resize() {
      if (!canvas || !context) return;
      const { width, height } = canvas.getBoundingClientRect();
      const pixelRatio = window.devicePixelRatio || 1;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      board = generateBoard({ width, height, seed: BOARD_SEED, grid: GRID_PX });
      pulses = createAmbientPulses(board);
      if (prefersReducedMotion) draw();
    }

    function drawTrace(trace: Trace) {
      if (!context) return;
      const nearness = pointer
        ? Math.max(0, 1 - distanceToTrace(pointer, trace) / POINTER_RADIUS_PX)
        : 0;
      const accent = trace.accent === "human" ? colors.human : colors.signal;

      context.globalAlpha = 0.16 + nearness * 0.7;
      context.strokeStyle = nearness > 0 ? accent : colors.signal;
      context.lineWidth = 1.5 + nearness;
      context.beginPath();
      context.moveTo(trace.points[0]!.x, trace.points[0]!.y);
      for (const point of trace.points.slice(1)) context.lineTo(point.x, point.y);
      context.stroke();

      // Pads at both ends
      context.globalAlpha = 0.35 + nearness * 0.6;
      for (const pad of [trace.points[0]!, trace.points[trace.points.length - 1]!]) {
        context.beginPath();
        context.arc(pad.x, pad.y, PAD_RADIUS_PX, 0, Math.PI * 2);
        context.stroke();
      }
    }

    function drawPulse(pulse: Pulse) {
      if (!context) return;
      const color = pulse.trace.accent === "human" ? colors.human : colors.signal;
      const fade = pulse.isBurst ? 1 - pulse.progress * 0.6 : 1;
      context.fillStyle = color;
      context.shadowColor = color;
      context.shadowBlur = 12;
      // A short tail: the head plus three fading points behind it.
      for (let tail = 0; tail < 4; tail++) {
        const progress = pulse.progress - (tail * 8) / pulse.trace.length;
        if (progress < 0) break;
        const point = pointAlong(pulse.trace, progress);
        context.globalAlpha = fade * (1 - tail * 0.25);
        context.beginPath();
        context.arc(point.x, point.y, 2.6 - tail * 0.5, 0, Math.PI * 2);
        context.fill();
      }
      context.shadowBlur = 0;
    }

    function draw() {
      if (!canvas || !context) return;
      const { width, height } = canvas.getBoundingClientRect();
      context.clearRect(0, 0, width, height);

      if (pointer) {
        const glow = context.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          POINTER_RADIUS_PX * 1.5,
        );
        glow.addColorStop(0, `${colors.signal}22`);
        glow.addColorStop(1, "transparent");
        context.globalAlpha = 1;
        context.fillStyle = glow;
        context.fillRect(0, 0, width, height);
      }

      for (const trace of board.traces) drawTrace(trace);
      for (const pulse of pulses) drawPulse(pulse);
      context.globalAlpha = 1;
    }

    function tick(now: number) {
      const elapsedSeconds = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      for (const pulse of pulses) {
        pulse.progress +=
          (PULSE_SPEED_PX_PER_S * elapsedSeconds * (pulse.isBurst ? 1.8 : 1)) / pulse.trace.length;
        if (!pulse.isBurst && pulse.progress > 1) pulse.progress -= 1;
      }
      pulses = pulses.filter((pulse) => !pulse.isBurst || pulse.progress <= 1);
      draw();
      frameId = requestAnimationFrame(tick);
    }

    function start() {
      if (prefersReducedMotion || frameId) return;
      lastTime = performance.now();
      frameId = requestAnimationFrame(tick);
    }

    function stop() {
      cancelAnimationFrame(frameId);
      frameId = 0;
    }

    function toLocalPoint(event: PointerEvent): Point {
      const rect = canvas!.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    }

    function handlePointerMove(event: PointerEvent) {
      pointer = toLocalPoint(event);
    }

    function handlePointerLeave() {
      pointer = null;
    }

    function handlePointerDown(event: PointerEvent) {
      const origin = toLocalPoint(event);
      const nearest = [...board.traces]
        .sort((a, b) => distanceToTrace(origin, a) - distanceToTrace(origin, b))
        .slice(0, BURST_SIZE);
      pulses.push(...nearest.map((trace) => ({ trace, progress: 0, isBurst: true })));
    }

    function handleVisibilityChange() {
      if (document.hidden) stop();
      else start();
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerleave", handlePointerLeave);
    canvas.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
      canvas.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}

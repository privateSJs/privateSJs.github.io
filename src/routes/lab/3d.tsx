// SPIKE – throwaway 3D test page for approach C. Not linked from the menu.
import { createFileRoute } from "@tanstack/react-router";

import { PcbScene } from "../../features/lab-3d/components/PcbScene.tsx";

export const Route = createFileRoute("/lab/3d")({
  component: Lab3dPage,
});

function Lab3dPage() {
  return (
    <section className="relative h-dvh w-full">
      <div className="absolute inset-0">
        <PcbScene />
      </div>
      <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-end px-6 pb-24">
        <p className="font-mono text-sm text-signal">3D test · approach C</p>
        <h1 className="mt-3 text-5xl font-semibold tracking-tight md:text-7xl">Cześć, jestem Jarek</h1>
        <p className="mt-4 max-w-xl text-lg text-muted">
          Automatyk. Elektryka, elektronika, programowanie – i piłka nożna po godzinach.
        </p>
      </div>
    </section>
  );
}

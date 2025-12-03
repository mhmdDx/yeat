// components/gl/index.tsx
"use client";

import { Perf } from "r3f-perf";
import { Canvas } from "@react-three/fiber";
import { useControls } from "leva";
import { Particles } from "./particles";
import { VignetteShader } from "./shaders/vignetteShader";
import dynamic from "next/dynamic";
import { Suspense } from "react";

// الحل السحري: تحميل Effects بدون SSR أبدًا
const Effects = dynamic(
  () => import("@react-three/drei").then((mod) => mod.Effects),
  { ssr: false, loading: () => null }
);

export const GL = ({ hovering }: { hovering: boolean }) => {
  const controls = useControls("Particle System", {
    speed: { value: 1.0, min: 0, max: 2, step: 0.01 },
    noiseScale: { value: 0.6, min: 0.1, max: 5, step: 0.1 },
    noiseIntensity: { value: 0.52, min: 0, max: 2, step: 0.01 },
    timeScale: { value: 1, min: 0, max: 2, step: 0.01 },
    focus: { value: 3.8, min: 0.1, max: 20, step: 0.1 },
    aperture: { value: 1.79, min: 0, max: 2, step: 0.01 },
    pointSize: { value: 10.0, min: 0.1, max: 10, step: 0.1 },
    opacity: { value: 0.8, min: 0, max: 1, step: 0.01 },
    planeScale: { value: 10.0, min: 0.1, max: 10, step: 0.1 },
    size: { value: 512, options: [256, 512, 1024] },
    vignetteDarkness: { value: 1.5, min: 0, max: 2, step: 0.1 },
    vignetteOffset: { value: 0.4, min: 0, max: 2, step: 0.1 },
    useManualTime: { value: false },
    manualTime: { value: 0, min: 0, max: 50, step: 0.01 },
  });

  return (
    <div id="webgl">
      <Canvas
        camera={{
          position: [1.26, 2.66, -1.82],
          fov: 50,
          near: 0.01,
          far: 300,
        }}
        gl={{ antialias: false }}
      >
        {/* <Perf position="top-left" /> */}
        <color attach="background" args={["#000"]} />

        <Particles
          speed={controls.speed}
          aperture={controls.aperture}
          focus={controls.focus}
          size={controls.size}
          noiseScale={controls.noiseScale}
          noiseIntensity={controls.noiseIntensity}
          timeScale={controls.timeScale}
          pointSize={controls.pointSize}
          opacity={controls.opacity}
          planeScale={controls.planeScale}
          useManualTime={controls.useManualTime}
          manualTime={controls.manualTime}
          introspect={hovering}
        />

        {/* هنا الـ Effects هيتحمل بس في الكلاينت */}
        <Suspense fallback={null}>
          <Effects multisamping={0} disableGamma>
            <shaderPass
              args={[VignetteShader]}
              uniforms-darkness-value={controls.vignetteDarkness}
              uniforms-offset-value={controls.vignetteOffset}
            />
          </Effects>
        </Suspense>
      </Canvas>
    </div>
  );
};
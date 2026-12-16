"use client";

import { Canvas } from "@react-three/fiber";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

const noSubscription = () => () => {};
let webglSupport: boolean | undefined;
function hasWebGL() {
  if (webglSupport === undefined) {
    const context = document.createElement("canvas").getContext("webgl2");
    webglSupport = Boolean(context);
    context?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return webglSupport;
}

/**
 * The shared 3D canvas: lights, camera, and a loop that stops when the canvas is
 * off screen. Shows `fallback` (a flat picture) when WebGL is missing.
 */
export function Stage({ children, fallback }: { children: ReactNode; fallback: ReactNode }) {
  const holder = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const supported = useSyncExternalStore(noSubscription, hasWebGL, () => true);

  useEffect(() => {
    if (!holder.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: "120px",
    });
    observer.observe(holder.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={holder} className="absolute inset-0" aria-hidden="true">
      {supported ? (
        <Canvas
          flat
          shadows
          dpr={[1, 1.75]}
          frameloop={visible ? "always" : "never"}
          camera={{ fov: 30, position: [0, 0, 9.4] }}
          style={{ touchAction: "pan-y" }}
        >
          <hemisphereLight args={["#ffffff", "#d3e0fa", 2.5]} />
          <directionalLight
            position={[-3.5, 7, 5]}
            intensity={2}
            castShadow
            shadow-mapSize={[1024, 1024]}
            shadow-camera-left={-4.5}
            shadow-camera-right={4.5}
            shadow-camera-top={4.5}
            shadow-camera-bottom={-4.5}
            shadow-bias={-0.0006}
            shadow-normalBias={0.02}
          />
          {children}
        </Canvas>
      ) : (
        fallback
      )}
    </div>
  );
}

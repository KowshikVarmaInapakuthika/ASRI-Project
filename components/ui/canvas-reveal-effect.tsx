"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useRef, useMemo } from "react";

function Stars() {
  const pointsRef = useRef<THREE.Points>(null);

  // Generate star positions once
  const positions = useMemo(() => {
    const arr = new Float32Array(2000 * 3);
    for (let i = 0; i < 2000 * 3; i++) {
      arr[i] = (Math.random() - 0.5) * 20; // spread stars out
    }
    return arr;
  }, []);

  // Create star material
  const material = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: new THREE.Color("#ff9cf5"), // pink-purple glow
        size: 0.05,
        transparent: true,
      }),
    []
  );

  // Animate twinkling + parallax
  useFrame(({ clock, mouse }) => {
    if (pointsRef.current) {
      const t = clock.getElapsedTime();

      // twinkle by oscillating opacity
      const flicker = 0.6 + 0.4 * Math.sin(t * 2.0);
      (pointsRef.current.material as THREE.PointsMaterial).opacity = flicker;

      // slight parallax effect with mouse
      pointsRef.current.rotation.y = t * 0.02 + mouse.x * 0.1;
      pointsRef.current.rotation.x = mouse.y * 0.05;
    }
  });

  return (
    <points ref={pointsRef} geometry={new THREE.BufferGeometry()}>
      <bufferAttribute
        attach="attributes-position"
        args={[positions, 3]}
      />
      <primitive object={material} attach="material" />
    </points>
  );
}

export function CanvasRevealEffect() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 8], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <Stars />
      </Canvas>
    </div>
  );
}

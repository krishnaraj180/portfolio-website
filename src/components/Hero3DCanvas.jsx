"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles, Torus } from "@react-three/drei";

function Sculpture() {
  const groupRef = useRef(null);

  useFrame(({ pointer }) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y +=
      (pointer.x * 0.45 - groupRef.current.rotation.y) * 0.05;
    groupRef.current.rotation.x +=
      (-pointer.y * 0.3 - groupRef.current.rotation.x) * 0.05;
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.8} rotationIntensity={0.6} floatIntensity={0.9}>
        <mesh scale={1.35}>
          <icosahedronGeometry args={[1, 16]} />
          <MeshDistortMaterial
            color="#4F7CFF"
            emissive="#111A2E"
            emissiveIntensity={0.65}
            roughness={0.18}
            metalness={0.85}
            distort={0.35}
            speed={2}
          />
        </mesh>
      </Float>
      <Float speed={1.4} rotationIntensity={1.1} floatIntensity={0.5}>
        <Torus args={[2.05, 0.03, 16, 80]} rotation={[Math.PI / 3, 0.4, 0]}>
          <meshStandardMaterial
            color="#A78BFA"
            emissive="#A78BFA"
            emissiveIntensity={0.55}
            roughness={0.2}
            metalness={0.9}
          />
        </Torus>
      </Float>
      <Sparkles
        count={28}
        scale={5}
        size={1.6}
        speed={0.35}
        opacity={0.45}
        color="#A78BFA"
      />
    </group>
  );
}

export default function Hero3DCanvas() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 opacity-85"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.2], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 4, 4]} intensity={2} color="#F5F7FF" />
        <pointLight position={[-4, -2, 3]} intensity={1.8} color="#4F7CFF" />
        <pointLight position={[3, -3, 2]} intensity={1.4} color="#A78BFA" />
        <Suspense fallback={null}>
          <Sculpture />
        </Suspense>
      </Canvas>
    </div>
  );
}

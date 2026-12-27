"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles, Torus } from "@react-three/drei";

function UniverseCore() {
  const groupRef = useRef(null);

  useFrame(({ pointer }) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += (pointer.x * 0.5 - groupRef.current.rotation.y) * 0.05;
    groupRef.current.rotation.x += (-pointer.y * 0.35 - groupRef.current.rotation.x) * 0.05;
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.6} rotationIntensity={0.5} floatIntensity={0.7}>
        <mesh scale={1.1}>
          <icosahedronGeometry args={[1, 16]} />
          <MeshDistortMaterial
            color="#4F7CFF"
            emissive="#111A2E"
            emissiveIntensity={0.7}
            roughness={0.18}
            metalness={0.88}
            distort={0.28}
            speed={1.8}
          />
        </mesh>
      </Float>
      <Torus args={[1.65, 0.025, 16, 80]} rotation={[Math.PI / 3, 0.4, 0]}>
        <meshStandardMaterial
          color="#0B5CFF"
          emissive="#0B5CFF"
          emissiveIntensity={0.35}
          roughness={0.2}
          metalness={0.85}
        />
      </Torus>
      <Torus args={[2.0, 0.02, 16, 80]} rotation={[-Math.PI / 4, 0.6, 0]}>
        <meshStandardMaterial
          color="#1D4ED8"
          emissive="#1D4ED8"
          emissiveIntensity={0.3}
          roughness={0.2}
          metalness={0.85}
        />
      </Torus>
      <Sparkles
        count={24}
        scale={4.5}
        size={1.8}
        speed={0.3}
        opacity={0.75}
        color="#0B5CFF"
      />
    </group>
  );
}

export default function UniverseCanvas() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 4.6], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 4, 4]} intensity={2} color="#F5F7FF" />
      <pointLight position={[-4, -2, 3]} intensity={1.8} color="#4F7CFF" />
      <pointLight position={[3, -3, 2]} intensity={1.4} color="#A78BFA" />
      <Suspense fallback={null}>
        <UniverseCore />
      </Suspense>
    </Canvas>
  );
}

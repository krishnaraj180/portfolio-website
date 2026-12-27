"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles, Torus } from "@react-three/drei";
import * as THREE from "three";

function Sculpture({ cursorRef, lowPower }) {
  const groupRef = useRef(null);
  const coreRef = useRef(null);
  const ringRef = useRef(null);

  useFrame(({ clock }, delta) => {
    if (!groupRef.current) return;

    const pointer = lowPower ? { x: 0, y: 0 } : cursorRef.current;
    const time = lowPower ? 0 : clock.elapsedTime;

    groupRef.current.rotation.y = THREE.MathUtils.damp(
      groupRef.current.rotation.y,
      pointer.x * 0.28 + time * 0.045,
      3,
      delta,
    );
    groupRef.current.rotation.x = THREE.MathUtils.damp(
      groupRef.current.rotation.x,
      -pointer.y * 0.18,
      3,
      delta,
    );
    groupRef.current.position.x = THREE.MathUtils.damp(
      groupRef.current.position.x,
      pointer.x * 0.12,
      2.5,
      delta,
    );
    groupRef.current.position.y = THREE.MathUtils.damp(
      groupRef.current.position.y,
      pointer.y * 0.08,
      2.5,
      delta,
    );
    groupRef.current.rotation.z = THREE.MathUtils.damp(
      groupRef.current.rotation.z,
      pointer.x * 0.08,
      3,
      delta,
    );

    if (coreRef.current) {
      if (!lowPower) coreRef.current.rotation.z += delta * 0.08;
      coreRef.current.scale.setScalar(
        1 + Math.sin(time * 1.4) * (lowPower ? 0.015 : 0.025),
      );
    }
    if (ringRef.current && !lowPower) {
      ringRef.current.rotation.z += delta * 0.16;
      ringRef.current.rotation.x = Math.sin(time * 0.45) * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      <Float
        speed={lowPower ? 0 : 1.1}
        rotationIntensity={lowPower ? 0 : 0.28}
        floatIntensity={lowPower ? 0 : 0.5}
      >
        <mesh ref={coreRef} scale={1.22} rotation={[0.2, 0.35, 0.1]}>
          <icosahedronGeometry args={[1, lowPower ? 2 : 5]} />
          <MeshDistortMaterial
            color="#4F7CFF"
            emissive="#111A2E"
            emissiveIntensity={0.8}
            roughness={0.16}
            metalness={0.82}
            distort={lowPower ? 0 : 0.22}
            speed={lowPower ? 0 : 1.4}
          />
        </mesh>
      </Float>

      <Float
        speed={lowPower ? 0 : 0.8}
        rotationIntensity={lowPower ? 0 : 0.24}
        floatIntensity={lowPower ? 0 : 0.3}
      >
        <mesh
          position={[0.12, 0.04, 0.18]}
          scale={0.72}
          rotation={[0.4, 0.1, 0.2]}
        >
          <octahedronGeometry args={[1, 2]} />
          <meshStandardMaterial
            color="#A78BFA"
            emissive="#4F7CFF"
            emissiveIntensity={0.45}
            roughness={0.2}
            metalness={0.72}
            transparent
            opacity={0.82}
          />
        </mesh>
      </Float>

      <Float
        speed={lowPower ? 0 : 0.65}
        rotationIntensity={lowPower ? 0 : 0.18}
        floatIntensity={lowPower ? 0 : 0.24}
      >
        <mesh position={[-1.78, 1.18, -0.15]} scale={0.18}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#A78BFA"
            emissive="#A78BFA"
            emissiveIntensity={0.7}
            roughness={0.25}
            metalness={0.8}
          />
        </mesh>
      </Float>

      <Float
        speed={lowPower ? 0 : 0.7}
        rotationIntensity={lowPower ? 0 : 0.2}
        floatIntensity={lowPower ? 0 : 0.28}
      >
        <mesh
          position={[1.74, -1.08, -0.2]}
          scale={0.22}
          rotation={[0.4, 0.2, 0]}
        >
          <tetrahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#4F7CFF"
            emissive="#4F7CFF"
            emissiveIntensity={0.65}
            roughness={0.22}
            metalness={0.8}
          />
        </mesh>
      </Float>

      <Float
        speed={lowPower ? 0 : 0.58}
        rotationIntensity={lowPower ? 0 : 0.16}
        floatIntensity={lowPower ? 0 : 0.2}
      >
        <mesh position={[1.7, 1.12, -0.35]} scale={0.14}>
          <octahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#A78BFA"
            emissive="#4F7CFF"
            emissiveIntensity={0.72}
            roughness={0.2}
            metalness={0.82}
          />
        </mesh>
      </Float>

      <Torus
        ref={ringRef}
        args={[1.8, 0.025, 16, 96]}
        rotation={[Math.PI / 3, 0.35, 0]}
      >
        <meshStandardMaterial
          color="#A78BFA"
          emissive="#A78BFA"
          emissiveIntensity={0.72}
          roughness={0.18}
          metalness={0.92}
        />
      </Torus>
      <Torus args={[2.12, 0.012, 12, 72]} rotation={[-Math.PI / 4, 0.55, 0]}>
        <meshStandardMaterial
          color="#4F7CFF"
          emissive="#4F7CFF"
          emissiveIntensity={0.5}
          roughness={0.2}
          metalness={0.88}
          transparent
          opacity={0.7}
        />
      </Torus>

      <Torus args={[1.52, 0.018, 12, 80]} rotation={[0.55, -0.8, 0.2]}>
        <meshStandardMaterial
          color="#A78BFA"
          emissive="#A78BFA"
          emissiveIntensity={0.58}
          roughness={0.2}
          metalness={0.9}
          transparent
          opacity={0.8}
        />
      </Torus>

      <Sparkles
        count={lowPower ? 12 : 42}
        scale={5.2}
        size={lowPower ? 1.25 : 1.75}
        speed={lowPower ? 0 : 0.22}
        opacity={lowPower ? 0.3 : 0.56}
        color="#A78BFA"
      />
    </group>
  );
}

function MovingCamera({ cursorRef, lowPower }) {
  useFrame(({ camera }, delta) => {
    const pointer = lowPower ? { x: 0, y: 0 } : cursorRef.current;

    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      pointer.x * 0.18,
      1.6,
      delta,
    );
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      pointer.y * 0.12,
      1.6,
      delta,
    );
    camera.lookAt(0, 0, 0);
  });

  return null;
}

export default function Hero3DCanvas() {
  const cursorRef = useRef({ x: 0, y: 0 });
  const [lowPower, setLowPower] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointer = window.matchMedia("(pointer: coarse)");

    const updatePowerMode = () => {
      setLowPower(reducedMotion.matches || coarsePointer.matches);
    };

    const handlePointerMove = (event) => {
      cursorRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      cursorRef.current.y = (event.clientY / window.innerHeight) * -2 + 1;
    };

    updatePowerMode();
    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    reducedMotion.addEventListener?.("change", updatePowerMode);
    coarsePointer.addEventListener?.("change", updatePowerMode);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      reducedMotion.removeEventListener?.("change", updatePowerMode);
      coarsePointer.removeEventListener?.("change", updatePowerMode);
    };
  }, []);

  return (
    <div
      className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[135%] w-[135%] -translate-x-1/2 -translate-y-1/2 opacity-90"
      aria-hidden="true"
    >
      <Canvas
        dpr={lowPower ? 1 : [1, 1.5]}
        camera={{ position: [0, 0, 5.2], fov: 45 }}
        gl={{
          antialias: !lowPower,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <ambientLight intensity={0.65} />
        <directionalLight
          position={[4, 4, 4]}
          intensity={2.2}
          color="#F5F7FF"
        />
        <pointLight position={[-4, -2, 3]} intensity={2} color="#4F7CFF" />
        <pointLight position={[3, -3, 2]} intensity={1.5} color="#A78BFA" />
        <Suspense fallback={null}>
          <MovingCamera cursorRef={cursorRef} lowPower={lowPower} />
          <Sculpture cursorRef={cursorRef} lowPower={lowPower} />
        </Suspense>
      </Canvas>
    </div>
  );
}

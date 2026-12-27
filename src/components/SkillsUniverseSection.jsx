"use client";

import { Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles, Torus } from "@react-three/drei";
import { motion } from "framer-motion";
import {
  ChevronDown,
  Code2,
  Database,
  Layers,
  Lock,
  Server,
  Wrench,
} from "lucide-react";

const ORBIT_TECHS = [
  {
    name: "React.js",
    desc: "Component-based UI library for interactive web apps.",
  },
  {
    name: "Next.js",
    desc: "Full-stack React framework with App Router & SSR.",
  },
  {
    name: "JavaScript",
    desc: "Core language powering dynamic web experiences.",
  },
  {
    name: "TypeScript",
    desc: "Typed JavaScript for scalable, maintainable code.",
  },
  { name: "Node.js", desc: "Server-side JavaScript runtime for fast APIs." },
  { name: "MongoDB", desc: "NoSQL document database for flexible schemas." },
  {
    name: "Tailwind CSS",
    desc: "Utility-first CSS for rapid responsive styling.",
  },
  { name: "Redux Toolkit", desc: "Predictable centralized state management." },
  { name: "Socket.IO", desc: "Real-time bidirectional event communication." },
];

const SKILL_CATEGORIES = [
  {
    category: "Frontend",
    icon: Code2,
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    category: "State Management",
    icon: Layers,
    items: ["Redux Toolkit", "Zustand", "Context API"],
  },
  {
    category: "Backend & APIs",
    icon: Server,
    items: ["Node.js", "Express.js", "REST APIs", "Socket.IO", "Multer"],
  },
  {
    category: "Database",
    icon: Database,
    items: ["MongoDB", "Mongoose"],
  },
  {
    category: "Authentication & Testing",
    icon: Lock,
    items: ["JWT", "RBAC", "Jest", "Automated Testing"],
  },
  {
    category: "Development Tools",
    icon: Wrench,
    items: ["Git", "GitHub", "VS Code", "Vercel"],
  },
];

function UniverseCore() {
  const groupRef = useRef(null);

  useFrame(({ pointer }) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y +=
      (pointer.x * 0.5 - groupRef.current.rotation.y) * 0.05;
    groupRef.current.rotation.x +=
      (-pointer.y * 0.35 - groupRef.current.rotation.x) * 0.05;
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
          color="#4F7CFF"
          emissive="#4F7CFF"
          emissiveIntensity={0.6}
          roughness={0.2}
          metalness={0.9}
        />
      </Torus>
      <Torus args={[2.0, 0.02, 16, 80]} rotation={[-Math.PI / 4, 0.6, 0]}>
        <meshStandardMaterial
          color="#A78BFA"
          emissive="#A78BFA"
          emissiveIntensity={0.55}
          roughness={0.2}
          metalness={0.9}
        />
      </Torus>
      <Sparkles
        count={24}
        scale={4.5}
        size={1.5}
        speed={0.3}
        opacity={0.45}
        color="#A78BFA"
      />
    </group>
  );
}

export default function SkillsUniverseSection() {
  const [activeTech, setActiveTech] = useState(ORBIT_TECHS[0]);
  const [expanded, setExpanded] = useState(() =>
    Object.fromEntries(SKILL_CATEGORIES.map((c) => [c.category, true])),
  );

  function toggleCategory(cat) {
    setExpanded((prev) => ({ ...prev, [cat]: !prev[cat] }));
  }

  return (
    <section id="skills" className="py-20">
      <div className="mx-auto w-[min(1180px,calc(100%-32px))]">
        <div className="mb-10">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#4F7CFF]">
            MY EXPERTISE
          </p>
          <h2 className="mb-2 text-3xl font-extrabold tracking-tight text-[#F5F7FF] sm:text-4xl">
            MY TECH UNIVERSE.
          </h2>
          <p className="max-w-2xl text-sm text-[#A6B0C3]">
            Every technology is another tool to turn ideas into meaningful
            digital experiences.
          </p>
        </div>

        {/* Interactive 3D Technology Universe */}
        <div className="mb-12 rounded-2xl border border-[#293650] bg-[#111A2E]/75 p-6 backdrop-blur-xl md:p-8">
          <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative flex h-[230px] items-center justify-center">
              <Canvas
                dpr={[1, 1.5]}
                camera={{ position: [0, 0, 4.6], fov: 45 }}
                gl={{ antialias: true, alpha: true }}
              >
                <ambientLight intensity={0.7} />
                <directionalLight
                  position={[4, 4, 4]}
                  intensity={2}
                  color="#F5F7FF"
                />
                <pointLight
                  position={[-4, -2, 3]}
                  intensity={1.8}
                  color="#4F7CFF"
                />
                <pointLight
                  position={[3, -3, 2]}
                  intensity={1.4}
                  color="#A78BFA"
                />
                <Suspense fallback={null}>
                  <UniverseCore />
                </Suspense>
              </Canvas>
            </div>

            <div>
              <div className="mb-5 rounded-xl border border-[#4F7CFF]/30 bg-[#0B1020]/80 p-4">
                <p className="m-0 text-sm font-bold text-[#F5F7FF]">
                  {activeTech.name}
                </p>
                <p className="m-0 mt-1 text-xs leading-relaxed text-[#A6B0C3]">
                  {activeTech.desc}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {ORBIT_TECHS.map((tech) => {
                  const isSelected = activeTech.name === tech.name;
                  return (
                    <button
                      key={tech.name}
                      type="button"
                      onMouseEnter={() => setActiveTech(tech)}
                      onClick={() => setActiveTech(tech)}
                      className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                        isSelected
                          ? "border-[#4F7CFF] bg-[#4F7CFF] text-[#F5F7FF] shadow-lg shadow-[#4F7CFF]/30"
                          : "border-[#293650] bg-[#18243A] text-[#E2E8F0] hover:border-[#A78BFA] hover:text-[#F5F7FF]"
                      }`}
                    >
                      {tech.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 6 Interactive Glassmorphism Skill Cards */}
        <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map(({ category, icon: Icon, items }) => {
            const isOpen = expanded[category];
            return (
              <motion.div
                key={category}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl border border-[#293650] bg-[#18243A]/80 p-5 backdrop-blur-md transition hover:border-[#4F7CFF]/60 hover:shadow-[0_12px_32px_-12px_rgba(79,124,255,0.28)]"
              >
                <button
                  type="button"
                  onClick={() => toggleCategory(category)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 text-left focus:outline-none"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#4F7CFF]/15 text-[#4F7CFF]">
                      <Icon size={18} />
                    </div>
                    <h3 className="m-0 text-base font-bold text-[#F5F7FF]">
                      {category}
                    </h3>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`text-[#A6B0C3] transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-[#293650] bg-[#0B1020] px-2.5 py-1 text-xs font-medium text-[#E2E8F0] transition hover:border-[#A78BFA] hover:text-[#A78BFA]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

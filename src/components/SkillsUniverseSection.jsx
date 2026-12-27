"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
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

const UniverseCanvas = dynamic(() => import("@/components/UniverseCanvas"), {
  ssr: false,
});

const ORBIT_TECHS = [
  { name: "React.js", desc: "Component-based UI library for interactive web apps." },
  { name: "Next.js", desc: "Full-stack React framework with App Router & SSR." },
  { name: "JavaScript", desc: "Core language powering dynamic web experiences." },
  { name: "TypeScript", desc: "Typed JavaScript for scalable, maintainable code." },
  { name: "Node.js", desc: "Server-side JavaScript runtime for fast APIs." },
  { name: "MongoDB", desc: "NoSQL document database for flexible schemas." },
  { name: "Tailwind CSS", desc: "Utility-first CSS for rapid responsive styling." },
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
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0B5CFF]">
            MY EXPERTISE
          </p>
          <h2 className="mb-2 text-3xl font-extrabold tracking-tight text-[#07102B] sm:text-4xl">
            MY TECH UNIVERSE.
          </h2>
          <p className="max-w-2xl text-sm text-[#475569]">
            Every technology is another tool to turn ideas into meaningful
            digital experiences.
          </p>
        </div>

        {/* Interactive 3D Technology Universe */}
        <div className="mb-12 overflow-hidden rounded-3xl border border-blue-200/70 bg-gradient-to-br from-[#f4f7fe] via-white to-[#eef4ff] p-6 shadow-[0_14px_40px_-12px_rgba(11,92,255,0.14)] md:p-8">
          <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative flex h-[260px] items-center justify-center rounded-2xl border border-blue-100 bg-white/70 shadow-inner">
              <div
                className="pointer-events-none absolute h-44 w-44 rounded-full bg-[#0b5cff]/10 blur-2xl"
                aria-hidden="true"
              />
              <UniverseCanvas />
            </div>

            <div className="flex flex-col justify-center">
              <div className="mb-5 rounded-2xl border border-blue-200 bg-white p-5 shadow-sm">
                <div className="mb-1.5 flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#0b5cff]" />
                  <p className="m-0 text-base font-extrabold text-[#07102b]">
                    {activeTech.name}
                  </p>
                </div>
                <p className="m-0 text-xs leading-relaxed text-[#3d4766]">
                  {activeTech.desc}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {ORBIT_TECHS.map((tech) => {
                  const isSelected = activeTech.name === tech.name;
                  return (
                    <button
                      key={tech.name}
                      type="button"
                      onMouseEnter={() => setActiveTech(tech)}
                      onClick={() => setActiveTech(tech)}
                      className={`rounded-xl border px-3.5 py-2.5 text-center text-xs font-semibold transition ${
                        isSelected
                          ? "border-[#0b5cff] bg-[#0b5cff] !text-white shadow-md shadow-[#0b5cff]/25"
                          : "border-slate-200 bg-white !text-[#07102b] hover:border-[#0b5cff] hover:!text-[#0b5cff]"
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
                className="rounded-2xl border border-[#1E293B] bg-[#FFFFFF]/80 p-5 backdrop-blur-md transition hover:border-[#0B5CFF]/60 hover:shadow-[0_12px_32px_-12px_rgba(79,124,255,0.28)]"
              >
                <button
                  type="button"
                  onClick={() => toggleCategory(category)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 text-left focus:outline-none"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B5CFF]/15 text-[#0B5CFF]">
                      <Icon size={18} />
                    </div>
                    <h3 className="m-0 text-base font-bold text-[#07102B]">
                      {category}
                    </h3>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`text-[#475569] transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-[#1E293B] bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium text-[#1E293B] transition hover:border-[#0B5CFF] hover:text-[#0B5CFF]"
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

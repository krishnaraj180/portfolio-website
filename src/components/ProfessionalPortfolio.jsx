"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  Check,
  Code2,
  Database,
  Download,
  ExternalLink,
  Eye,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  Menu,
  Phone,
  Server,
  Terminal,
  Wrench,
  X,
} from "lucide-react";
import AboutSection from "@/components/AboutSection";
import ContactForm from "@/components/ContactForm";
import SkillsUniverseSection from "@/components/SkillsUniverseSection";

const Hero3DCanvas = dynamic(() => import("@/components/Hero3DCanvas"), {
  ssr: false,
});
import { portfolio } from "@/data/portfolio";
import { projects } from "@/data/projects";

const navItems = [
  ["Home", "#top"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
];

const skillEcosystem = [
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
    category: "Tools",
    icon: Wrench,
    items: ["Git", "GitHub", "VS Code", "Vercel"],
  },
];

function Header({ activeSection, onOpenResume }) {
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  return (
    <header className="sticky top-0 z-50 border-b border-[#F5F7FF]/10 bg-[#0B1020]/85 backdrop-blur-xl">
      <motion.div
        style={{ scaleX, transformOrigin: "0%" }}
        className="h-[2px] w-full bg-[#4F7CFF]"
      />
      <div className="mx-auto flex min-h-[72px] w-[min(1180px,calc(100%-32px))] items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-[#F5F7FF]"
        >
          <span className="font-mono text-[#4F7CFF]">&lt;/&gt;</span>
          <span>Krishnaraj.R</span>
        </a>

        <button
          type="button"
          className="rounded-lg border border-[#F5F7FF]/15 p-2 text-[#F5F7FF] md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close navigation" : "Open navigation"}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav
          className={`${
            open ? "flex" : "hidden"
          } absolute left-0 right-0 top-[74px] flex-col gap-4 border-b border-[#F5F7FF]/10 bg-[#0B1020] p-6 md:static md:flex md:flex-row md:items-center md:gap-7 md:border-none md:bg-transparent md:p-0`}
          aria-label="Main navigation"
        >
          {navItems.map(([label, href]) => {
            const isActive = activeSection === href.slice(1);
            return (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={`text-sm font-medium transition hover:text-[#4F7CFF] ${
                  isActive ? "text-[#4F7CFF]" : "text-[#E2E8F0]/80"
                }`}
              >
                {label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onOpenResume();
            }}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#F5F7FF]/20 bg-[#18243A] px-3.5 text-xs font-semibold leading-none text-[#F5F7FF] md:hidden"
          >
            Preview <Eye size={14} />
          </button>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#F5F7FF]/20 bg-[#18243A] px-3.5 text-xs font-semibold leading-none text-[#F5F7FF] transition hover:border-[#4F7CFF] hover:text-[#4F7CFF]"
          >
            Preview <Eye size={14} />
          </button>
          <a
            href="/images/Resume.pdf"
            download="Krishnaraj-R-Resume.pdf"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#4F7CFF] bg-[#4F7CFF] px-3.5 text-xs font-bold leading-none text-[#F5F7FF] transition hover:bg-[#3B68EB]"
          >
            Download <Download size={14} />
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [tiltEnabled, setTiltEnabled] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointer = window.matchMedia("(pointer: coarse)");

    const updateTiltAvailability = () => {
      setTiltEnabled(!reducedMotion.matches && !coarsePointer.matches);
    };

    updateTiltAvailability();
    reducedMotion.addEventListener?.("change", updateTiltAvailability);
    coarsePointer.addEventListener?.("change", updateTiltAvailability);

    return () => {
      reducedMotion.removeEventListener?.("change", updateTiltAvailability);
      coarsePointer.removeEventListener?.("change", updateTiltAvailability);
    };
  }, []);

  function handleMouseMove(e) {
    if (!tiltEnabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    setTilt({ x, y });
  }

  return (
    <section id="top" className="relative overflow-hidden py-16 md:py-24">
      <div className="mx-auto grid w-[min(1180px,calc(100%-32px))] items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10"
        >
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#4F7CFF]/30 bg-[#111A2E]/80 px-4 py-1.5 text-xs font-medium text-[#E2E8F0]">
            <span className="h-2 w-2 rounded-full bg-[#4F7CFF] shadow-[0_0_10px_#4F7CFF]" />
            Available for Full Stack Developer opportunities
          </div>

          <h1 className="mb-5 text-4xl font-extrabold leading-[1.05] tracking-tight text-[#F5F7FF] sm:text-5xl lg:text-6xl">
            BUILDING <span className="text-[#4F7CFF]">DIGITAL EXPERIENCES</span>{" "}
            THAT INSPIRE.
          </h1>

          <p className="mb-8 max-w-xl text-sm leading-relaxed text-[#A6B0C3] sm:text-base">
            I&apos;m Krishnaraj, a developer passionate about creating modern,
            responsive, and interactive digital experiences using modern
            frontend technologies and the MERN stack.
          </p>

          <div className="mb-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#4F7CFF] px-6 py-3 text-sm font-bold text-[#F5F7FF] shadow-lg shadow-[#4F7CFF]/20 transition hover:-translate-y-0.5 hover:bg-[#3B68EB]"
            >
              View Projects <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#F5F7FF]/25 bg-[#18243A]/80 px-6 py-3 text-sm font-semibold text-[#F5F7FF] transition hover:border-[#4F7CFF] hover:text-[#4F7CFF]"
            >
              Contact Me <Mail size={16} />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-[#A6B0C3]">
            <a
              href="https://github.com/krishnaraj180"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-[#4F7CFF]"
            >
              <Github size={16} /> GitHub
            </a>
            <a
              href="https://linkedin.com/in/krishnaraj180"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-[#4F7CFF]"
            >
              <Linkedin size={16} /> LinkedIn
            </a>
            <a
              href={`mailto:${portfolio.email}`}
              className="inline-flex items-center gap-1.5 transition hover:text-[#4F7CFF]"
            >
              <Mail size={16} /> {portfolio.email}
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55 }}
          className="relative mx-auto flex min-h-[400px] w-full max-w-[400px] items-center justify-center"
        >
          <Hero3DCanvas />

          {/* 3D Glass Frame with Mouse Tilt */}
          <motion.div
            onMouseMove={tiltEnabled ? handleMouseMove : undefined}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            animate={{ rotateX: tilt.x, rotateY: tilt.y }}
            transition={{ type: "spring", stiffness: 220, damping: 20 }}
            style={{ transformStyle: "preserve-3d", perspective: 1000 }}
            className="relative z-10 overflow-hidden rounded-3xl border border-[#F5F7FF]/20 bg-[#18243A]/60 p-2 shadow-2xl backdrop-blur-md"
          >
            <img
              src="/images/krishnaraj-portrait.png"
              alt={`${portfolio.name} portrait`}
              className="h-[289px] w-[247px] rounded-2xl object-cover sm:h-[315px] sm:w-[272px]"
            />
          </motion.div>

          {/* Floating Tech Pills (unobstructed perimeter) */}
          <div className="pointer-events-none absolute -left-8 top-10 z-20 hidden rounded-full border border-[#4F7CFF]/35 bg-[#0B1020]/90 px-3 py-1 text-[10px] font-semibold text-[#F5F7FF] shadow-lg backdrop-blur-md sm:block">
            React · Next.js
          </div>
          <div className="pointer-events-none absolute -right-8 bottom-16 z-20 hidden rounded-full border border-[#A78BFA]/35 bg-[#0B1020]/90 px-3 py-1 text-[10px] font-semibold text-[#A78BFA] shadow-lg backdrop-blur-md sm:block">
            TS · Node · MongoDB
          </div>

          {/* Floating Mini Code Card */}
          <div className="absolute -left-3 bottom-6 z-20 rounded-xl border border-[#4F7CFF]/30 bg-[#18243A]/90 px-3.5 py-2.5 shadow-xl backdrop-blur-md">
            <div className="flex items-center gap-2 text-[11px] font-mono text-[#4F7CFF]">
              <Terminal size={13} />
              <span>MERN · Next.js</span>
            </div>
            <p className="m-0 mt-0.5 text-[11px] text-[#E2E8F0]">
              {portfolio.experience[0].company} Intern
            </p>
          </div>

          {/* Floating Code Editor Snippet */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-4 top-8 z-20 hidden rounded-xl border border-[#A78BFA]/30 bg-[#0B1020]/90 px-3.5 py-2.5 font-mono text-[11px] shadow-xl backdrop-blur-md sm:block"
          >
            <div className="mb-1 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#4F7CFF]" />
              <span className="h-2 w-2 rounded-full bg-[#A78BFA]" />
              <span className="text-[10px] text-[#A6B0C3]">stack.ts</span>
            </div>
            <p className="m-0 text-[#E2E8F0]">
              <span className="text-[#A78BFA]">const</span> role ={" "}
              <span className="text-[#4F7CFF]">&quot;FullStack&quot;</span>;
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Minimal Animated Scroll Indicator */}
      <div className="mt-10 flex justify-center">
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="flex flex-col items-center gap-1.5 text-[11px] font-medium text-[#A6B0C3] transition hover:text-[#4F7CFF]"
        >
          <span>Scroll to explore</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="h-4 w-2.5 rounded-full border border-[#4F7CFF]/60 p-0.5"
          >
            <span className="block h-1.5 w-1.5 rounded-full bg-[#4F7CFF]" />
          </motion.span>
        </a>
      </div>
    </section>
  );
}

function About() {
  return (
    <section
      id="about"
      className="border-y border-[#F5F7FF]/10 bg-[#18243A]/60 py-16"
    >
      <div className="mx-auto grid w-[min(1180px,calc(100%-32px))] gap-10 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#4F7CFF]">
            About Me
          </p>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-[#F5F7FF]">
            Crafting clean interfaces &amp; dependable full-stack systems.
          </h2>
          <p className="mb-6 text-sm leading-relaxed text-[#A6B0C3]">
            {portfolio.summary}
          </p>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-[#F5F7FF]/10 bg-[#0B1020] p-4">
              <span className="block text-[#A6B0C3]">Degree</span>
              <strong className="mt-1 block text-[#F5F7FF]">
                B.Tech Information Technology
              </strong>
              <span className="mt-0.5 block text-[#4F7CFF]">CGPA 8.00</span>
            </div>
            <div className="rounded-xl border border-[#F5F7FF]/10 bg-[#0B1020] p-4">
              <span className="block text-[#A6B0C3]">Location</span>
              <strong className="mt-1 block text-[#F5F7FF]">
                {portfolio.location}
              </strong>
              <span className="mt-0.5 block text-[#E2E8F0]">2022 – 2026</span>
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {portfolio.workflow.map(([step, title, desc]) => (
            <div
              key={step}
              className="rounded-2xl border border-[#F5F7FF]/10 bg-[#0B1020] p-5 transition hover:border-[#4F7CFF]/40"
            >
              <span className="mb-2 inline-block font-mono text-xs font-bold text-[#4F7CFF]">
                {step}
              </span>
              <h3 className="mb-1.5 text-base font-bold text-[#F5F7FF]">
                {title}
              </h3>
              <p className="m-0 text-xs leading-relaxed text-[#A6B0C3]">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="py-16">
      <div className="mx-auto w-[min(1180px,calc(100%-32px))]">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#4F7CFF]">
          Technology Ecosystem
        </p>
        <h2 className="mb-6 text-3xl font-extrabold tracking-tight text-[#F5F7FF]">
          Tools &amp; Technologies I Build With
        </h2>

        {/* Floating Core Stack Orbit */}
        <div className="mb-8 flex flex-wrap items-center gap-3">
          {["React.js", "Next.js", "TypeScript", "Node.js", "MongoDB"].map(
            (tech, i) => (
              <motion.span
                key={tech}
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 3 + i * 0.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[#4F7CFF]/35 bg-[#111A2E]/90 px-4 py-1.5 text-xs font-semibold text-[#F5F7FF] shadow-md backdrop-blur-md"
              >
                <span className="h-2 w-2 rounded-full bg-[#A78BFA]" />
                {tech}
              </motion.span>
            ),
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillEcosystem.map(({ category, icon: Icon, items }) => (
            <motion.div
              key={category}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl border border-[#F5F7FF]/12 bg-[#18243A] p-5 transition hover:border-[#4F7CFF]/45"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#111A2E] text-[#4F7CFF]">
                  <Icon size={18} />
                </div>
                <h3 className="text-base font-bold text-[#F5F7FF]">
                  {category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-[#F5F7FF]/12 bg-[#0B1020] px-2.5 py-1 text-xs font-medium text-[#E2E8F0] transition hover:border-[#4F7CFF] hover:text-[#4F7CFF]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects({ onQuickView }) {
  const [filter, setFilter] = useState("All");
  const filters = useMemo(
    () => ["All", ...new Set(projects.map((p) => p.category))],
    [],
  );
  const visibleProjects = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((p) => p.category === filter),
    [filter],
  );

  return (
    <section
      id="projects"
      className="border-y border-[#F5F7FF]/10 bg-[#18243A]/50 py-16"
    >
      <div className="mx-auto w-[min(1180px,calc(100%-32px))]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#4F7CFF]">
              SELECTED WORK
            </p>
            <h2 className="mb-2 text-3xl font-extrabold tracking-tight text-[#F5F7FF] sm:text-4xl">
              THINGS I&apos;VE BUILT.
            </h2>
            <p className="m-0 max-w-xl text-sm text-[#A6B0C3]">
              Exploring ideas, solving problems, and building digital
              experiences through code.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  filter === item
                    ? "bg-[#4F7CFF] text-[#F5F7FF]"
                    : "border border-[#F5F7FF]/15 bg-[#0B1020] text-[#E2E8F0] hover:border-[#4F7CFF]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => {
            const isCollabSpotlight =
              filter === "All" && index === 0 && project.id === "collabboard";
            return (
              <motion.article
                key={project.id}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.22 }}
                className={`flex flex-col overflow-hidden rounded-2xl border bg-[#0B1020] transition hover:border-[#4F7CFF]/50 ${
                  isCollabSpotlight
                    ? "border-[#4F7CFF]/35 md:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-[1.15fr_1fr]"
                    : "border-[#F5F7FF]/12"
                }`}
              >
                {/* 3D Browser Window Mockup */}
                <a
                  href={`/projects/${project.slug}`}
                  className="block border-b border-[#F5F7FF]/10 bg-[#18243A] lg:border-b-0 lg:border-r"
                >
                  <div className="flex items-center gap-1.5 border-b border-[#F5F7FF]/10 px-3.5 py-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#4F7CFF]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#E2E8F0]/30" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#4F7CFF]/60" />
                    <span className="ml-2 truncate font-mono text-[10px] text-[#A6B0C3]">
                      {project.slug}.krishnaraj
                    </span>
                  </div>
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={project.screenshot}
                      alt={project.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 hover:scale-[1.03]"
                    />
                  </div>
                </a>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="mb-2 flex items-center justify-between text-[11px] font-semibold">
                      <span className="text-[#4F7CFF]">{project.category}</span>
                      <span className="text-[#A6B0C3]">
                        {project.projectType}
                      </span>
                    </div>
                    <h3 className="mb-2 text-xl font-bold text-[#F5F7FF]">
                      <a
                        href={`/projects/${project.slug}`}
                        className="hover:text-[#4F7CFF]"
                      >
                        {project.name}
                      </a>
                    </h3>
                    <p className="mb-4 text-xs leading-relaxed text-[#A6B0C3]">
                      {project.description}
                    </p>
                    <div className="mb-4 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#F5F7FF]/10 bg-[#18243A] px-2 py-0.5 text-[11px] text-[#E2E8F0]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#F5F7FF]/10 pt-3">
                    <div className="flex items-center gap-3">
                      {project.live && project.live !== "#" ? (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#4F7CFF] hover:underline"
                        >
                          Live Demo <ExternalLink size={12} />
                        </a>
                      ) : (
                        <a
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#4F7CFF] hover:underline"
                        >
                          Case Study <ArrowUpRight size={12} />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => onQuickView(project)}
                        className="inline-flex items-center gap-1 rounded-full border border-[#4F7CFF]/35 bg-[#4F7CFF]/10 px-2.5 py-1 text-[11px] font-semibold text-[#4F7CFF] transition hover:bg-[#4F7CFF] hover:text-[#F5F7FF]"
                      >
                        <Layers size={12} /> Explore
                      </button>
                    </div>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.name} GitHub`}
                        className="text-[#A6B0C3] transition hover:text-[#4F7CFF]"
                      >
                        <Github size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ExperienceAndEducation() {
  const exp = portfolio.experience[0];
  return (
    <section id="experience" className="py-16">
      <div className="mx-auto grid w-[min(1180px,calc(100%-32px))] gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#F5F7FF]/12 bg-[#18243A] p-6">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#4F7CFF]">
            Experience
          </p>
          <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="text-lg font-bold text-[#F5F7FF]">{exp.role}</h3>
              <p className="text-xs font-semibold text-[#E2E8F0]">
                {exp.company} · {exp.location}
              </p>
            </div>
            <span className="rounded-full bg-[#111A2E] px-3 py-1 text-[11px] font-semibold text-[#4F7CFF]">
              {exp.period}
            </span>
          </div>
          <ul className="space-y-2 text-xs leading-relaxed text-[#A6B0C3]">
            {exp.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check size={14} className="mt-0.5 shrink-0 text-[#4F7CFF]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-[#F5F7FF]/12 bg-[#18243A] p-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#4F7CFF]">
              Education
            </p>
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#111A2E] text-[#4F7CFF]">
                <GraduationCap size={20} />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#F5F7FF]">
                  B.Tech Information Technology
                </h3>
                <p className="text-xs text-[#E2E8F0]">
                  Anand Institute of Higher Technology (2022–2026)
                </p>
                <span className="mt-1 inline-block text-xs font-semibold text-[#4F7CFF]">
                  CGPA 8.00
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#F5F7FF]/12 bg-[#18243A] p-6">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#4F7CFF]">
              Certifications
            </p>
            <div className="space-y-2.5">
              {portfolio.certifications.map(([name, issuer, period]) => (
                <div
                  key={name}
                  className="flex items-center justify-between gap-4 rounded-xl border border-[#F5F7FF]/10 bg-[#0B1020] px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <Award size={16} className="text-[#4F7CFF]" />
                    <div>
                      <strong className="block text-xs text-[#F5F7FF]">
                        {name}
                      </strong>
                      <span className="text-[11px] text-[#A6B0C3]">
                        {issuer}
                      </span>
                    </div>
                  </div>
                  <span className="text-[11px] text-[#A6B0C3]">{period}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState("");

  function handleCopy(label, value) {
    navigator.clipboard?.writeText(value);
    setCopied(`${label} copied!`);
    setTimeout(() => setCopied(""), 2200);
  }

  return (
    <section
      id="contact"
      className="border-t border-[#F5F7FF]/10 bg-[#18243A]/70 py-16"
    >
      <div className="mx-auto w-[min(1180px,calc(100%-32px))]">
        <div className="mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#4F7CFF]">
            LET&apos;S CONNECT
          </p>
          <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-[#F5F7FF] sm:text-4xl">
            LET&apos;S BUILD SOMETHING{" "}
            <span className="text-[#4F7CFF]">AMAZING TOGETHER.</span>
          </h2>
          <p className="max-w-xl text-sm text-[#A6B0C3]">
            Have an opportunity, project idea, or just want to connect? I&apos;d
            love to hear from you.
          </p>
        </div>

        <div className="relative mb-8 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-[#F5F7FF]/12 bg-[#0B1020] p-6">
          {copied && (
            <span className="absolute -top-3 right-6 rounded-full bg-[#4F7CFF] px-3 py-1 text-xs font-bold text-[#F5F7FF] shadow-lg">
              {copied}
            </span>
          )}
          <div className="flex flex-wrap gap-6 text-xs">
            <div>
              <span className="flex items-center gap-1 text-[#A6B0C3]">
                <Mail size={12} className="text-[#4F7CFF]" /> Email
              </span>
              <button
                type="button"
                onClick={() => handleCopy("Email", portfolio.email)}
                className="font-semibold text-[#F5F7FF] hover:text-[#4F7CFF]"
              >
                {portfolio.email}
              </button>
            </div>
            <div>
              <span className="flex items-center gap-1 text-[#A6B0C3]">
                <Phone size={12} className="text-[#4F7CFF]" /> Phone
              </span>
              <button
                type="button"
                onClick={() => handleCopy("Phone", portfolio.phone)}
                className="font-semibold text-[#F5F7FF] hover:text-[#4F7CFF]"
              >
                {portfolio.phone}
              </button>
            </div>
            <div>
              <span className="flex items-center gap-1 text-[#A6B0C3]">
                <MapPin size={12} className="text-[#4F7CFF]" /> Location
              </span>
              <span className="font-semibold text-[#F5F7FF]">
                {portfolio.location}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/krishnaraj180"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#F5F7FF]/20 px-4 text-xs font-semibold text-[#F5F7FF] hover:border-[#4F7CFF] hover:text-[#4F7CFF]"
            >
              <Github size={14} /> GitHub
            </a>
            <a
              href="https://linkedin.com/in/krishnaraj180"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#F5F7FF]/20 px-4 text-xs font-semibold text-[#F5F7FF] hover:border-[#4F7CFF] hover:text-[#4F7CFF]"
            >
              <Linkedin size={14} /> LinkedIn
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-[#293650] bg-[#18243A]/60 p-6 shadow-2xl backdrop-blur-xl md:p-8">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

export default function ProfessionalPortfolio() {
  const [activeSection, setActiveSection] = useState("top");
  const [resumeOpen, setResumeOpen] = useState(false);
  const [quickViewProject, setQuickViewProject] = useState(null);

  useEffect(() => {
    const ids = ["top", "about", "skills", "projects", "experience", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="professional-site">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header
        activeSection={activeSection}
        onOpenResume={() => setResumeOpen(true)}
      />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <AboutSection />
        <SkillsUniverseSection />
        <Projects onQuickView={setQuickViewProject} />
        <ExperienceAndEducation />
        <Contact />
      </main>

      {resumeOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-label="Resume Preview"
          onClick={() => setResumeOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#F5F7FF]/20 bg-[#18243A]"
          >
            <div className="flex items-center justify-between border-b border-[#F5F7FF]/10 px-5 py-3">
              <strong className="text-sm text-[#F5F7FF]">
                Krishnaraj R. — Resume
              </strong>
              <div className="flex items-center gap-3">
                <a
                  href="/images/Resume.pdf"
                  download="Krishnaraj-R-Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#4F7CFF] px-3 py-1.5 text-xs font-bold text-[#F5F7FF] hover:bg-[#3B68EB]"
                >
                  Download <Download size={13} />
                </a>
                <button
                  type="button"
                  onClick={() => setResumeOpen(false)}
                  aria-label="Close resume preview"
                  className="rounded-lg p-1 text-[#A6B0C3] hover:bg-white/10 hover:text-[#F5F7FF]"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
            <object
              data="/images/Resume.pdf#toolbar=0"
              type="application/pdf"
              className="h-full w-full bg-white"
            >
              <div className="flex h-full flex-col items-center justify-center gap-4 bg-[#18243A] p-6 text-center">
                <p className="text-sm text-[#E2E8F0]">
                  Your browser cannot display the PDF inline.
                </p>
                <a
                  href="/images/Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#4F7CFF] px-4 py-2 text-xs font-bold text-[#F5F7FF] hover:bg-[#3B68EB]"
                >
                  Open Resume in New Tab <ExternalLink size={14} />
                </a>
              </div>
            </object>
          </div>
        </div>
      )}

      {quickViewProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-label={`${quickViewProject.name} Quick View`}
          onClick={() => setQuickViewProject(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#F5F7FF]/20 bg-[#18243A] shadow-2xl"
          >
            <div className="relative aspect-[16/9] bg-[#0B1020]">
              <img
                src={quickViewProject.screenshot}
                alt={quickViewProject.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#18243A] via-[#18243A]/30 to-transparent" />
              <div className="absolute left-5 top-4 flex flex-wrap gap-2">
                <span className="rounded-full border border-[#F5F7FF]/20 bg-[#0B1020]/85 px-3 py-1 text-[11px] font-semibold text-[#F5F7FF]">
                  {quickViewProject.category}
                </span>
                <span className="rounded-full border border-[#4F7CFF]/40 bg-[#4F7CFF]/15 px-3 py-1 text-[11px] font-semibold text-[#4F7CFF]">
                  {quickViewProject.projectType}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setQuickViewProject(null)}
                aria-label="Close quick view"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-[#F5F7FF]/20 bg-[#0B1020]/85 text-[#F5F7FF] transition hover:border-[#4F7CFF] hover:bg-[#4F7CFF] hover:text-[#F5F7FF]"
              >
                <X size={16} />
              </button>
              <div className="absolute bottom-4 left-5 right-5">
                <h3 className="text-2xl font-extrabold tracking-tight text-[#F5F7FF]">
                  {quickViewProject.name}
                </h3>
              </div>
            </div>

            <div className="space-y-5 p-6">
              <div>
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-[#4F7CFF]">
                  Overview
                </p>
                <p className="text-sm leading-relaxed text-[#E2E8F0]">
                  {quickViewProject.overview || quickViewProject.problem}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#F5F7FF]/10 bg-[#0B1020] p-4">
                  <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#A6B0C3]">
                    Key Features
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#E2E8F0]">
                    {quickViewProject.features.slice(0, 4).map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check
                          size={14}
                          className="mt-0.5 shrink-0 text-[#4F7CFF]"
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[#F5F7FF]/10 bg-[#0B1020] p-4">
                  <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#A6B0C3]">
                    Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {quickViewProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#4F7CFF]/30 bg-[#4F7CFF]/10 px-2.5 py-1 text-[11px] font-medium text-[#4F7CFF]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F5F7FF]/10 pt-4">
                <a
                  href={`/projects/${quickViewProject.slug}`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#4F7CFF] px-4 text-xs font-bold text-[#F5F7FF] transition hover:bg-[#3B68EB]"
                >
                  Full Case Study <ArrowUpRight size={14} />
                </a>
                <div className="flex items-center gap-2.5">
                  {quickViewProject.live && quickViewProject.live !== "#" && (
                    <a
                      href={quickViewProject.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#F5F7FF]/20 bg-[#0B1020] px-4 text-xs font-semibold text-[#F5F7FF] transition hover:border-[#4F7CFF] hover:text-[#4F7CFF]"
                    >
                      Live Demo <ExternalLink size={14} />
                    </a>
                  )}
                  {quickViewProject.github && (
                    <a
                      href={quickViewProject.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#F5F7FF]/20 bg-[#0B1020] px-4 text-xs font-semibold text-[#F5F7FF] transition hover:border-[#4F7CFF] hover:text-[#4F7CFF]"
                    >
                      GitHub <Github size={14} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      <footer className="border-t border-[#F5F7FF]/10 bg-[#18243A] py-6">
        <div className="mx-auto flex w-[min(1180px,calc(100%-32px))] flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-bold text-[#F5F7FF]">
            <span className="font-mono text-[#4F7CFF]">&lt;/&gt;</span>
            <span>Krishnaraj.R</span>
            <span className="ml-2 text-xs font-normal text-[#A6B0C3]">
              © {new Date().getFullYear()} All rights reserved.
            </span>
          </div>
          <a
            href="#top"
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F5F7FF]/15 bg-[#0B1020] text-[#4F7CFF] transition hover:border-[#4F7CFF]"
          >
            <ArrowUp size={15} />
          </a>
        </div>
      </footer>
    </div>
  );
}

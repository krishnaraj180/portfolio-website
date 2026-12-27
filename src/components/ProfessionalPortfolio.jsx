"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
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
import HeroShowcase from "@/components/HeroShowcase";
import IntroLoader from "@/components/IntroLoader";
import MagneticLink from "@/components/MagneticLink";
import SkillsUniverseSection from "@/components/SkillsUniverseSection";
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

function handleSpotlightMove(e) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
}

function Header({ activeSection, onOpenResume }) {
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <motion.div
        style={{ scaleX, transformOrigin: "0%" }}
        className="h-[2px] w-full bg-[#0b5cff]"
      />
      <div className="mx-auto flex min-h-[72px] w-[min(1180px,calc(100%-32px))] items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-2 text-lg font-extrabold tracking-tight !text-[#07102b]"
        >
          <span className="font-mono text-[#0b5cff]">&lt;/&gt;</span>
          <span>Krishnaraj.R</span>
        </a>

        <button
          type="button"
          className="rounded-lg border border-slate-200 p-2 text-[#07102b] md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close navigation" : "Open navigation"}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav
          className={`${
            open ? "flex" : "hidden"
          } absolute left-0 right-0 top-[74px] flex-col gap-2 border-b border-slate-200 bg-white p-6 md:static md:flex md:flex-row md:items-center md:gap-1.5 md:border-none md:bg-transparent md:p-0`}
          aria-label="Main navigation"
        >
          {navItems.map(([label, href]) => {
            const isActive = activeSection === href.slice(1);
            return (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={`relative rounded-full px-3.5 py-1.5 text-sm font-semibold transition hover:!text-[#0b5cff] ${
                  isActive ? "!text-[#0b5cff]" : "!text-[#07102b]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="glass-pill absolute inset-0 -z-10 hidden !border-[#0b5cff]/25 !bg-[#0b5cff]/10 md:block"
                    aria-hidden="true"
                  />
                )}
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
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 text-xs font-semibold leading-none text-[#07102b] md:hidden"
          >
            Preview <Eye size={14} />
          </button>
          <a
            href="/images/Resume.pdf"
            download="Krishnaraj-R-Resume.pdf"
            onClick={() => setOpen(false)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0b5cff] px-3.5 text-xs font-bold leading-none !text-white md:hidden"
          >
            Download <Download size={14} className="text-white" />
          </a>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 text-xs font-semibold leading-none text-[#07102b] transition hover:border-[#0b5cff] hover:text-[#0b5cff]"
          >
            Preview <Eye size={14} />
          </button>
          <MagneticLink
            href="/images/Resume.pdf"
            download="Krishnaraj-R-Resume.pdf"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#0b5cff] bg-[#0b5cff] px-3.5 text-xs font-bold leading-none !text-white transition hover:bg-[#0948cc]"
          >
            Download <Download size={14} className="text-white" />
          </MagneticLink>
        </div>
      </div>
    </header>
  );
}

function About() {
  return (
    <section
      id="about"
      className="border-y border-[#07102B]/10 bg-[#FFFFFF]/60 py-16"
    >
      <div className="mx-auto grid w-[min(1180px,calc(100%-32px))] gap-10 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#0B5CFF]">
            About Me
          </p>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-[#07102B]">
            Crafting clean interfaces &amp; dependable full-stack systems.
          </h2>
          <p className="mb-6 text-sm leading-relaxed text-[#475569]">
            {portfolio.summary}
          </p>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-[#07102B]/10 bg-[#FFFFFF] p-4">
              <span className="block text-[#475569]">Degree</span>
              <strong className="mt-1 block text-[#07102B]">
                B.Tech Information Technology
              </strong>
              <span className="mt-0.5 block text-[#0B5CFF]">CGPA 8.00</span>
            </div>
            <div className="rounded-xl border border-[#07102B]/10 bg-[#FFFFFF] p-4">
              <span className="block text-[#475569]">Location</span>
              <strong className="mt-1 block text-[#07102B]">
                {portfolio.location}
              </strong>
              <span className="mt-0.5 block text-[#1E293B]">2022 – 2026</span>
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {portfolio.workflow.map(([step, title, desc]) => (
            <div
              key={step}
              className="rounded-2xl border border-[#07102B]/10 bg-[#FFFFFF] p-5 transition hover:border-[#0B5CFF]/40"
            >
              <span className="mb-2 inline-block font-mono text-xs font-bold text-[#0B5CFF]">
                {step}
              </span>
              <h3 className="mb-1.5 text-base font-bold text-[#07102B]">
                {title}
              </h3>
              <p className="m-0 text-xs leading-relaxed text-[#475569]">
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
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#0B5CFF]">
          Technology Ecosystem
        </p>
        <h2 className="mb-6 text-3xl font-extrabold tracking-tight text-[#07102B]">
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
                className="inline-flex items-center gap-2 rounded-full border border-[#0B5CFF]/35 bg-[#F5F8FF]/90 px-4 py-1.5 text-xs font-semibold text-[#07102B] shadow-md backdrop-blur-md"
              >
                <span className="h-2 w-2 rounded-full bg-[#0B5CFF]" />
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
              className="rounded-2xl border border-[#07102B]/12 bg-[#FFFFFF] p-5 transition hover:border-[#0B5CFF]/45"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5F8FF] text-[#0B5CFF]">
                  <Icon size={18} />
                </div>
                <h3 className="text-base font-bold text-[#07102B]">
                  {category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-[#07102B]/12 bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium text-[#1E293B] transition hover:border-[#0B5CFF] hover:text-[#0B5CFF]"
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
      className="border-y border-[#07102B]/10 bg-[#FFFFFF]/50 py-16"
    >
      <div className="mx-auto w-[min(1180px,calc(100%-32px))]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0B5CFF]">
              SELECTED WORK
            </p>
            <h2 className="mb-2 text-3xl font-extrabold tracking-tight text-[#07102B] sm:text-4xl">
              THINGS I&apos;VE BUILT.
            </h2>
            <p className="m-0 max-w-xl text-sm text-[#475569]">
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
                    ? "bg-[#0B5CFF] text-white"
                    : "border border-[#07102B]/15 bg-[#FFFFFF] text-[#1E293B] hover:border-[#0B5CFF]"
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
                onMouseMove={handleSpotlightMove}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.22 }}
                className={`glass spotlight-card flex flex-col overflow-hidden transition hover:border-[#0B5CFF]/50 hover:shadow-[0_16px_40px_rgba(11,92,255,0.18)] ${
                  isCollabSpotlight
                    ? "border-[#0B5CFF]/35 md:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-[1.15fr_1fr]"
                    : ""
                }`}
              >
                {/* 3D Browser Window Mockup */}
                <a
                  href={`/projects/${project.slug}`}
                  className="block border-b border-[#07102B]/10 bg-[#FFFFFF] lg:border-b-0 lg:border-r"
                >
                  <div className="flex items-center gap-1.5 border-b border-[#07102B]/10 px-3.5 py-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#0B5CFF]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#1E293B]/30" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#0B5CFF]/60" />
                    <span className="ml-2 truncate font-mono text-[10px] text-[#475569]">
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
                      <span className="text-[#0B5CFF]">{project.category}</span>
                      <span className="text-[#475569]">
                        {project.projectType}
                      </span>
                    </div>
                    <h3 className="mb-2 text-xl font-bold text-[#07102B]">
                      <a
                        href={`/projects/${project.slug}`}
                        className="hover:text-[#0B5CFF]"
                      >
                        {project.name}
                      </a>
                    </h3>
                    <p className="mb-4 text-xs leading-relaxed text-[#475569]">
                      {project.description}
                    </p>
                    <div className="mb-4 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#07102B]/10 bg-[#FFFFFF] px-2 py-0.5 text-[11px] text-[#1E293B]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#07102B]/10 pt-3">
                    <div className="flex items-center gap-3">
                      {project.live && project.live !== "#" ? (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#0B5CFF] hover:underline"
                        >
                          Live Demo <ExternalLink size={12} />
                        </a>
                      ) : (
                        <a
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#0B5CFF] hover:underline"
                        >
                          Case Study <ArrowUpRight size={12} />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => onQuickView(project)}
                        className="inline-flex items-center gap-1 rounded-full border border-[#0B5CFF]/35 bg-[#0B5CFF]/10 px-2.5 py-1 text-[11px] font-semibold text-[#0B5CFF] transition hover:bg-[#0B5CFF] hover:text-[#07102B]"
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
                        className="text-[#475569] transition hover:text-[#0B5CFF]"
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
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="py-20">
      <div className="mx-auto w-[min(1180px,calc(100%-32px))]">
        <div className="mb-10">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0B5CFF]">
            MY JOURNEY
          </p>
          <h2 className="mb-2 text-3xl font-extrabold tracking-tight text-[#07102B] sm:text-4xl">
            EXPERIENCE &amp; EDUCATION.
          </h2>
        </div>

        <div ref={timelineRef} className="relative pl-8 sm:pl-10">
          {/* Background track */}
          <div
            className="absolute bottom-2 left-[11px] top-2 w-[2px] rounded-full bg-blue-200/70 sm:left-[15px]"
            aria-hidden="true"
          />
          {/* Scroll-drawn active blue line */}
          <motion.div
            style={{ scaleY: lineScaleY, transformOrigin: "top" }}
            className="absolute bottom-2 left-[11px] top-2 w-[2px] rounded-full bg-gradient-to-b from-[#0b5cff] via-[#3b82f6] to-[#0b5cff] sm:left-[15px]"
            aria-hidden="true"
          />

          <div className="space-y-6">
            {/* Experience Item */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              className="relative"
            >
              <span
                className="absolute -left-[29px] top-7 h-3.5 w-3.5 rounded-full border-2 border-[#0b5cff] bg-white shadow-[0_0_0_4px_rgba(11,92,255,0.14)] sm:-left-[33px]"
                aria-hidden="true"
              />
              <div
                onMouseMove={handleSpotlightMove}
                className="glass spotlight-card p-6"
              >
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#0B5CFF]">
                  Experience
                </p>
                <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-[#07102B]">
                      {exp.role}
                    </h3>
                    <p className="text-xs font-semibold text-[#1E293B]">
                      {exp.company} · {exp.location}
                    </p>
                  </div>
                  <span className="rounded-full border border-blue-200 bg-[#f4f7fe] px-3 py-1 text-[11px] font-semibold text-[#0B5CFF]">
                    {exp.period}
                  </span>
                </div>
                <ul className="space-y-2 text-xs leading-relaxed text-[#475569]">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        size={14}
                        className="mt-0.5 shrink-0 text-[#0B5CFF]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Education Item */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="relative"
            >
              <span
                className="absolute -left-[29px] top-7 h-3.5 w-3.5 rounded-full border-2 border-[#0b5cff] bg-white shadow-[0_0_0_4px_rgba(11,92,255,0.14)] sm:-left-[33px]"
                aria-hidden="true"
              />
              <div
                onMouseMove={handleSpotlightMove}
                className="glass spotlight-card p-6"
              >
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#0B5CFF]">
                  Education
                </p>
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0b5cff]/10 text-[#0B5CFF]">
                    <GraduationCap size={20} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#07102B]">
                      B.Tech Information Technology
                    </h3>
                    <p className="text-xs text-[#1E293B]">
                      Anand Institute of Higher Technology (2022–2026)
                    </p>
                    <span className="mt-1 inline-block text-xs font-semibold text-[#0B5CFF]">
                      CGPA 8.00
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Certifications Item */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="relative"
            >
              <span
                className="absolute -left-[29px] top-7 h-3.5 w-3.5 rounded-full border-2 border-[#0b5cff] bg-white shadow-[0_0_0_4px_rgba(11,92,255,0.14)] sm:-left-[33px]"
                aria-hidden="true"
              />
              <div
                onMouseMove={handleSpotlightMove}
                className="glass spotlight-card p-6"
              >
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#0B5CFF]">
                  Certifications
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {portfolio.certifications.map(([name, issuer, period]) => (
                    <div
                      key={name}
                      className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-[#f4f7fe]/80 px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <Award size={16} className="shrink-0 text-[#0B5CFF]" />
                        <div>
                          <strong className="block text-xs text-[#07102B]">
                            {name}
                          </strong>
                          <span className="text-[11px] text-[#475569]">
                            {issuer}
                          </span>
                        </div>
                      </div>
                      <span className="text-[11px] text-[#475569]">
                        {period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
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
      className="border-t border-[#07102B]/10 bg-[#FFFFFF]/70 py-16"
    >
      <div className="mx-auto w-[min(1180px,calc(100%-32px))]">
        <div className="mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0B5CFF]">
            LET&apos;S CONNECT
          </p>
          <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-[#07102B] sm:text-4xl">
            LET&apos;S BUILD SOMETHING{" "}
            <span className="text-[#0B5CFF]">AMAZING TOGETHER.</span>
          </h2>
          <p className="max-w-xl text-sm text-[#475569]">
            Have an opportunity, project idea, or just want to connect? I&apos;d
            love to hear from you.
          </p>
        </div>

        <div className="relative mb-8 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-[#07102B]/12 bg-[#FFFFFF] p-6">
          {copied && (
            <span className="absolute -top-3 right-6 rounded-full bg-[#0B5CFF] px-3 py-1 text-xs font-bold text-[#07102B] shadow-lg">
              {copied}
            </span>
          )}
          <div className="flex flex-wrap gap-6 text-xs">
            <div>
              <span className="flex items-center gap-1 text-[#475569]">
                <Mail size={12} className="text-[#0B5CFF]" /> Email
              </span>
              <button
                type="button"
                onClick={() => handleCopy("Email", portfolio.email)}
                className="font-semibold text-[#07102B] hover:text-[#0B5CFF]"
              >
                {portfolio.email}
              </button>
            </div>
            <div>
              <span className="flex items-center gap-1 text-[#475569]">
                <Phone size={12} className="text-[#0B5CFF]" /> Phone
              </span>
              <button
                type="button"
                onClick={() => handleCopy("Phone", portfolio.phone)}
                className="font-semibold text-[#07102B] hover:text-[#0B5CFF]"
              >
                {portfolio.phone}
              </button>
            </div>
            <div>
              <span className="flex items-center gap-1 text-[#475569]">
                <MapPin size={12} className="text-[#0B5CFF]" /> Location
              </span>
              <span className="font-semibold text-[#07102B]">
                {portfolio.location}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/krishnaraj180"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#07102B]/20 px-4 text-xs font-semibold text-[#07102B] hover:border-[#0B5CFF] hover:text-[#0B5CFF]"
            >
              <Github size={14} /> GitHub
            </a>
            <a
              href="https://linkedin.com/in/krishnaraj180"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#07102B]/20 px-4 text-xs font-semibold text-[#07102B] hover:border-[#0B5CFF] hover:text-[#0B5CFF]"
            >
              <Linkedin size={14} /> LinkedIn
            </a>
          </div>
        </div>

        <div className="glass-strong p-3 sm:p-4">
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
    <MotionConfig reducedMotion="user">
    <div className="professional-site">
      <IntroLoader />
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header
        activeSection={activeSection}
        onOpenResume={() => setResumeOpen(true)}
      />
      <main id="main-content" tabIndex={-1}>
        <HeroShowcase />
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
            className="flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#07102B]/20 bg-[#FFFFFF]"
          >
            <div className="flex items-center justify-between border-b border-[#07102B]/10 px-5 py-3">
              <strong className="text-sm text-[#07102B]">
                Krishnaraj R. — Resume
              </strong>
              <div className="flex items-center gap-3">
                <a
                  href="/images/Resume.pdf"
                  download="Krishnaraj-R-Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B5CFF] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#0948CC]"
                >
                  Download <Download size={13} />
                </a>
                <button
                  type="button"
                  onClick={() => setResumeOpen(false)}
                  aria-label="Close resume preview"
                  className="rounded-lg p-1 text-[#475569] hover:bg-white/10 hover:text-[#07102B]"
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
              <div className="flex h-full flex-col items-center justify-center gap-4 bg-[#FFFFFF] p-6 text-center">
                <p className="text-sm text-[#1E293B]">
                  Your browser cannot display the PDF inline.
                </p>
                <a
                  href="/images/Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0B5CFF] px-4 py-2 text-xs font-bold text-[#07102B] hover:bg-[#0948CC]"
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
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#07102B]/20 bg-[#FFFFFF] shadow-2xl"
          >
            <div className="relative aspect-[16/9] bg-[#FFFFFF]">
              <img
                src={quickViewProject.screenshot}
                alt={quickViewProject.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#FFFFFF] via-[#FFFFFF]/30 to-transparent" />
              <div className="absolute left-5 top-4 flex flex-wrap gap-2">
                <span className="rounded-full border border-[#07102B]/20 bg-[#FFFFFF]/85 px-3 py-1 text-[11px] font-semibold text-[#07102B]">
                  {quickViewProject.category}
                </span>
                <span className="rounded-full border border-[#0B5CFF]/40 bg-[#0B5CFF]/15 px-3 py-1 text-[11px] font-semibold text-[#0B5CFF]">
                  {quickViewProject.projectType}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setQuickViewProject(null)}
                aria-label="Close quick view"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-[#07102B]/20 bg-[#FFFFFF]/85 text-[#07102B] transition hover:border-[#0B5CFF] hover:bg-[#0B5CFF] hover:text-[#07102B]"
              >
                <X size={16} />
              </button>
              <div className="absolute bottom-4 left-5 right-5">
                <h3 className="text-2xl font-extrabold tracking-tight text-[#07102B]">
                  {quickViewProject.name}
                </h3>
              </div>
            </div>

            <div className="space-y-5 p-6">
              <div>
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-[#0B5CFF]">
                  Overview
                </p>
                <p className="text-sm leading-relaxed text-[#1E293B]">
                  {quickViewProject.overview || quickViewProject.problem}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#07102B]/10 bg-[#FFFFFF] p-4">
                  <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                    Key Features
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#1E293B]">
                    {quickViewProject.features.slice(0, 4).map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check
                          size={14}
                          className="mt-0.5 shrink-0 text-[#0B5CFF]"
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[#07102B]/10 bg-[#FFFFFF] p-4">
                  <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                    Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {quickViewProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#0B5CFF]/30 bg-[#0B5CFF]/10 px-2.5 py-1 text-[11px] font-medium text-[#0B5CFF]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#07102B]/10 pt-4">
                <a
                  href={`/projects/${quickViewProject.slug}`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0B5CFF] px-4 text-xs font-bold text-white transition hover:bg-[#0948CC]"
                >
                  Full Case Study <ArrowUpRight size={14} />
                </a>
                <div className="flex items-center gap-2.5">
                  {quickViewProject.live && quickViewProject.live !== "#" && (
                    <a
                      href={quickViewProject.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#07102B]/20 bg-[#FFFFFF] px-4 text-xs font-semibold text-[#07102B] transition hover:border-[#0B5CFF] hover:text-[#0B5CFF]"
                    >
                      Live Demo <ExternalLink size={14} />
                    </a>
                  )}
                  {quickViewProject.github && (
                    <a
                      href={quickViewProject.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#07102B]/20 bg-[#FFFFFF] px-4 text-xs font-semibold text-[#07102B] transition hover:border-[#0B5CFF] hover:text-[#0B5CFF]"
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

      <footer className="border-t border-[#07102B]/10 bg-[#FFFFFF] py-6">
        <div className="mx-auto flex w-[min(1180px,calc(100%-32px))] flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-bold text-[#07102B]">
            <span className="font-mono text-[#0B5CFF]">&lt;/&gt;</span>
            <span>Krishnaraj.R</span>
            <span className="ml-2 text-xs font-normal text-[#475569]">
              © {new Date().getFullYear()} All rights reserved.
            </span>
          </div>
          <a
            href="#top"
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#07102B]/15 bg-[#FFFFFF] text-[#0B5CFF] transition hover:border-[#0B5CFF]"
          >
            <ArrowUp size={15} />
          </a>
        </div>
      </footer>
    </div>
    </MotionConfig>
  );
}

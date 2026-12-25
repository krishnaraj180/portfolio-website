"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  Check,
  CheckCircle2,
  Code2,
  Download,
  ExternalLink,
  Eye,
  Github,
  GraduationCap,
  Layers,
  LayoutGrid,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  User,
  X,
} from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { portfolio } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";

const navItems = [
  ["Home", "#top"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
];

function Header({ activeSection, onOpenResume }) {
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0A14]/85 backdrop-blur-xl">
      <motion.div
        style={{ scaleX, transformOrigin: "0%" }}
        className="h-[2px] w-full bg-[#7C6CF0]"
      />
      <div className="mx-auto flex min-h-[72px] w-[min(1180px,calc(100%-32px))] items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-white"
        >
          <span className="font-mono text-[#7C6CF0]">&lt;/&gt;</span>
          <span>
            Krishnaraj <span className="text-[#7C6CF0]">R.</span>
          </span>
        </a>

        <button
          type="button"
          className="rounded-lg border border-white/10 p-2 text-white md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close navigation" : "Open navigation"}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav
          className={`${
            open ? "flex" : "hidden"
          } absolute left-0 right-0 top-[74px] flex-col gap-4 border-b border-white/10 bg-[#0B0A14] p-6 md:static md:flex md:flex-row md:items-center md:gap-7 md:border-none md:bg-transparent md:p-0`}
          aria-label="Main navigation"
        >
          {navItems.map(([label, href]) => {
            const isActive = activeSection === href.slice(1);
            return (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={`text-sm font-medium transition hover:text-[#7C6CF0] ${
                  isActive ? "text-[#7C6CF0]" : "text-zinc-400"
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
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#141322] px-4 py-2 text-xs font-semibold text-white transition hover:border-[#7C6CF0] hover:text-[#7C6CF0] md:hidden"
          >
            Preview CV <Eye size={14} />
          </button>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-[#141322] px-3.5 text-xs font-semibold leading-none text-white transition hover:border-[#7C6CF0] hover:text-[#7C6CF0]"
          >
            Preview  <Eye size={14} />
          </button>
          <a
            href="/images/Resume.pdf"
            download="Krishnaraj-R-Resume.pdf"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#7C6CF0] bg-[#7C6CF0] px-3.5 text-xs font-semibold leading-none text-white transition hover:bg-[#6C5CE7]"
          >
            Download  <Download size={14} />
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden py-14 md:py-20">
      <div className="mx-auto grid w-[min(1180px,calc(100%-32px))] items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#141322] px-3.5 py-1.5 text-xs font-medium text-zinc-300">
            <span>👋</span> Hello, I&apos;m
          </span>

          <h1 className="mb-2 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Krishnaraj <span className="text-[#7C6CF0]">R.</span>
          </h1>
          <p className="mb-4 text-xl font-bold text-zinc-200 sm:text-2xl">
            {portfolio.role}
          </p>
          <p className="mb-8 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            {portfolio.summary}
          </p>

          <div className="mb-8 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#7C6CF0] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#7C6CF0]/25 transition hover:-translate-y-0.5 hover:bg-[#6C5CE7]"
            >
              Hire Me <ArrowRight size={16} />
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#141322] px-6 py-3 text-sm font-semibold text-white transition hover:border-[#7C6CF0]"
            >
              View Projects <LayoutGrid size={16} />
            </a>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs font-medium text-zinc-400">
              Follow me on
            </span>
            <div className="flex items-center gap-2.5">
              <a
                href="https://github.com/krishnaraj180"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#141322] text-zinc-300 transition hover:border-[#7C6CF0] hover:text-white"
              >
                <Github size={16} />
              </a>
              <a
                href="https://linkedin.com/in/krishnaraj180"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#141322] text-zinc-300 transition hover:border-[#7C6CF0] hover:text-white"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={`mailto:${portfolio.email}`}
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#141322] text-zinc-300 transition hover:border-[#7C6CF0] hover:text-white"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative mx-auto flex w-full max-w-[380px] items-center justify-center"
        >
          <div className="absolute h-72 w-72 rounded-full bg-gradient-to-tr from-[#5B4FE9] to-[#7C6CF0] opacity-85 blur-[2px] sm:h-80 sm:w-80" />
          <div className="relative z-10 overflow-hidden rounded-3xl border border-white/15 bg-[#141322]/40">
            <img
              src="/images/krishnaraj-portrait.png"
              alt={`${portfolio.name} portrait`}
              className="h-[340px] w-[300px] object-cover sm:h-[380px] sm:w-[340px]"
            />
          </div>

          <div className="absolute -left-4 top-1/2 z-20 -translate-y-1/2 rounded-xl border border-white/10 bg-[#141322]/90 px-4 py-3 shadow-xl backdrop-blur-md">
            <strong className="block text-lg font-bold text-[#7C6CF0]">
              {portfolio.heroStats[0][0]}
            </strong>
            <span className="text-[11px] text-zinc-400">
              {portfolio.heroStats[0][1]}
            </span>
          </div>

          <div className="absolute -right-4 bottom-8 z-20 rounded-xl border border-white/10 bg-[#141322]/90 px-4 py-3 shadow-xl backdrop-blur-md">
            <strong className="block text-lg font-bold text-[#7C6CF0]">
              {portfolio.heroStats[1][0]}
            </strong>
            <span className="text-[11px] text-zinc-400">
              {portfolio.heroStats[1][1]}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Horizontal Stats Bar */}
      <div className="mx-auto mt-14 w-[min(1180px,calc(100%-32px))]">
        <div className="grid grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-[#141322] p-6 md:grid-cols-4">
          {[
            { icon: Code2, value: portfolio.heroStats[0][0], label: portfolio.heroStats[0][1] },
            { icon: CheckCircle2, value: portfolio.heroStats[1][0], label: portfolio.heroStats[1][1] },
            { icon: GraduationCap, value: portfolio.heroStats[2][0], label: portfolio.heroStats[2][1] },
            { icon: Layers, value: portfolio.heroStats[3][0], label: portfolio.heroStats[3][1] },
          ].map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#7C6CF0]/15 text-[#7C6CF0]">
                <Icon size={20} />
              </div>
              <div>
                <strong className="block text-xl font-bold text-white">
                  {value}
                </strong>
                <span className="text-xs text-zinc-400">{label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutAndSkills() {
  const flatSkills = skills.flatMap(([, items]) => items).slice(0, 8);
  return (
    <section id="about" className="py-12">
      <div
        id="skills"
        className="mx-auto grid w-[min(1180px,calc(100%-32px))] gap-10 lg:grid-cols-[0.95fr_1.05fr]"
      >
        <div>
          <h2 className="mb-4 text-2xl font-bold text-white">About Me</h2>
          <p className="mb-6 text-sm leading-relaxed text-zinc-400">
            {portfolio.summary}
          </p>
          <div className="mb-6 grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-white/10 bg-[#141322] p-3.5">
              <span className="block text-zinc-400">Education</span>
              <strong className="mt-1 block text-white">
                B.Tech Information Technology
              </strong>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#141322] p-3.5">
              <span className="block text-zinc-400">Location</span>
              <strong className="mt-1 block text-white">
                {portfolio.location}
              </strong>
            </div>
          </div>
          <a
            href="#experience"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#141322] px-5 py-2.5 text-xs font-semibold text-white transition hover:border-[#7C6CF0]"
          >
            More About Me <User size={14} />
          </a>
        </div>

        <div>
          <h2 className="mb-4 text-2xl font-bold text-white">My Skills</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {flatSkills.map((skill) => (
              <div
                key={skill}
                className="rounded-xl border border-white/10 bg-[#141322] p-3.5 transition hover:border-[#7C6CF0]/60"
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-semibold text-white">
                    {skill}
                  </span>
                  <Code2 size={14} className="text-[#7C6CF0]" />
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-full rounded-full bg-gradient-to-r from-[#6C5CE7] to-[#9D8DF1]" />
                </div>
              </div>
            ))}
          </div>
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
    <section id="projects" className="py-14">
      <div className="mx-auto w-[min(1180px,calc(100%-32px))]">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-white">Featured Projects</h2>
          <div className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                  filter === item
                    ? "bg-[#7C6CF0] text-white"
                    : "border border-white/10 bg-[#141322] text-zinc-400 hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#141322] transition hover:-translate-y-1 hover:border-[#7C6CF0]/60"
            >
              <a href={`/projects/${project.slug}`} className="block">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#0B0A14]">
                  <img
                    src={project.screenshot}
                    alt={project.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </a>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="mb-1 text-base font-bold text-white">
                  <a
                    href={`/projects/${project.slug}`}
                    className="hover:text-[#7C6CF0]"
                  >
                    {project.name}
                  </a>
                </h3>
                <p className="mb-2 text-[11px] font-medium text-[#7C6CF0]">
                  {project.stack.slice(0, 3).join(", ")}
                </p>
                <p className="mb-4 flex-1 text-xs leading-relaxed text-zinc-400">
                  {project.description}
                </p>
                <div className="flex items-center justify-between border-t border-white/10 pt-3">
                  <div className="flex items-center gap-3">
                    {project.live && project.live !== "#" ? (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#7C6CF0] hover:underline"
                      >
                        Live Demo <ExternalLink size={12} />
                      </a>
                    ) : (
                      <a
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#7C6CF0] hover:underline"
                      >
                        Case Study <ArrowUpRight size={12} />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onQuickView(project)}
                      className="inline-flex items-center gap-1 rounded-full border border-[#7C6CF0]/35 bg-[#7C6CF0]/10 px-2 py-1 text-[8px] font-semibold text-[#C4B5FD] transition hover:bg-[#7C6CF0] hover:text-white"
                    >
                      <Layers size={12} /> Peek ->
                    </button>
                  </div>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.name} GitHub`}
                      className="text-zinc-400 transition hover:text-white"
                    >
                      <Github size={16} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceAndCertifications() {
  const exp = portfolio.experience[0];
  return (
    <section id="experience" className="py-12">
      <div className="mx-auto grid w-[min(1180px,calc(100%-32px))] gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-[#141322] p-6">
          <h2 className="mb-4 text-xl font-bold text-white">Experience</h2>
          <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-white">{exp.role}</h3>
              <p className="text-xs font-semibold text-[#7C6CF0]">
                {exp.company} · {exp.location}
              </p>
            </div>
            <span className="rounded-full bg-[#7C6CF0]/15 px-3 py-1 text-[11px] font-semibold text-[#7C6CF0]">
              {exp.period}
            </span>
          </div>
          <ul className="space-y-2 text-xs leading-relaxed text-zinc-400">
            {exp.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check size={14} className="mt-0.5 shrink-0 text-[#7C6CF0]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#141322] p-6">
          <h2 className="mb-4 text-xl font-bold text-white">Certifications</h2>
          <div className="space-y-3">
            {portfolio.certifications.map(([name, issuer, period]) => (
              <div
                key={name}
                className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#0B0A14] p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#7C6CF0]/15 text-[#7C6CF0]">
                    <Award size={18} />
                  </div>
                  <div>
                    <strong className="block text-sm text-white">{name}</strong>
                    <span className="text-xs text-zinc-400">{issuer}</span>
                  </div>
                </div>
                <span className="text-xs text-zinc-500">{period}</span>
              </div>
            ))}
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
    <section id="contact" className="py-14">
      <div className="mx-auto w-[min(1180px,calc(100%-32px))]">
        <div className="relative mb-8 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-white/10 bg-[#141322] p-6">
          {copied && (
            <span className="absolute -top-3 right-6 rounded-full bg-[#7C6CF0] px-3 py-1 text-xs font-semibold text-white shadow-lg">
              {copied}
            </span>
          )}
          <div>
            <h2 className="text-lg font-bold text-white">
              Let&apos;s Work Together!
            </h2>
            <p className="text-xs text-zinc-400">
              Open to Full Stack Developer opportunities. Let&apos;s build
              something great together.
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-xs">
            <div>
              <span className="flex items-center gap-1 text-zinc-400">
                <Mail size={12} className="text-[#7C6CF0]" /> Email
              </span>
              <button
                type="button"
                onClick={() => handleCopy("Email", portfolio.email)}
                className="font-semibold text-white hover:text-[#7C6CF0]"
              >
                {portfolio.email}
              </button>
            </div>
            <div>
              <span className="flex items-center gap-1 text-zinc-400">
                <Phone size={12} className="text-[#7C6CF0]" /> Phone
              </span>
              <button
                type="button"
                onClick={() => handleCopy("Phone", portfolio.phone)}
                className="font-semibold text-white hover:text-[#7C6CF0]"
              >
                {portfolio.phone}
              </button>
            </div>
            <div>
              <span className="flex items-center gap-1 text-zinc-400">
                <MapPin size={12} className="text-[#7C6CF0]" /> Location
              </span>
              <span className="font-semibold text-white">
                {portfolio.location}
              </span>
            </div>
          </div>
          <a
            href={`mailto:${portfolio.email}`}
            className="inline-flex items-center gap-2 rounded-lg bg-[#7C6CF0] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#6C5CE7]"
          >
            Get In Touch <ArrowRight size={14} />
          </a>
        </div>

        <ContactForm />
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
        <AboutAndSkills />
        <Projects onQuickView={setQuickViewProject} />
        <ExperienceAndCertifications />
        <Contact />
      </main>

      {resumeOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-label="Resume Preview"
        >
          <div className="flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#141322]">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
              <strong className="text-sm text-white">
                Krishnaraj R. — Resume
              </strong>
              <div className="flex items-center gap-3">
                <a
                  href="/images/Resume.pdf"
                  download="Krishnaraj-R-Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#7C6CF0] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#6C5CE7]"
                >
                  Download <Download size={13} />
                </a>
                <button
                  type="button"
                  onClick={() => setResumeOpen(false)}
                  aria-label="Close resume preview"
                  className="rounded-lg p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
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
              <div className="flex h-full flex-col items-center justify-center gap-4 bg-[#141322] p-6 text-center">
                <p className="text-sm text-zinc-300">
                  Your browser cannot display the PDF inline.
                </p>
                <a
                  href="/images/Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#7C6CF0] px-4 py-2 text-xs font-semibold text-white hover:bg-[#6C5CE7]"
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
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#141322] shadow-[0_24px_80px_-15px_rgba(124,108,240,0.35)]"
          >
            <div className="relative aspect-[16/9] bg-[#0B0A14]">
              <img
                src={quickViewProject.screenshot}
                alt={quickViewProject.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141322] via-[#141322]/30 to-transparent" />
              <div className="absolute left-5 top-4 flex flex-wrap gap-2">
                <span className="rounded-full border border-white/15 bg-[#0B0A14]/80 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                  {quickViewProject.category}
                </span>
                <span className="rounded-full border border-[#7C6CF0]/40 bg-[#7C6CF0]/20 px-3 py-1 text-[11px] font-semibold text-[#C4B5FD] backdrop-blur-md">
                  {quickViewProject.projectType}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setQuickViewProject(null)}
                aria-label="Close quick view"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#0B0A14]/80 text-white backdrop-blur-md transition hover:border-[#7C6CF0] hover:bg-[#7C6CF0]"
              >
                <X size={16} />
              </button>
              <div className="absolute bottom-4 left-5 right-5">
                <h3 className="text-2xl font-extrabold tracking-tight text-white">
                  {quickViewProject.name}
                </h3>
              </div>
            </div>

            <div className="space-y-5 p-6">
              <div>
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-[#7C6CF0]">
                  Overview
                </p>
                <p className="text-sm leading-relaxed text-zinc-300">
                  {quickViewProject.overview || quickViewProject.problem}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-[#0B0A14]/70 p-4">
                  <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                    Key Features
                  </p>
                  <ul className="space-y-1.5 text-xs text-zinc-300">
                    {quickViewProject.features.slice(0, 4).map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check
                          size={14}
                          className="mt-0.5 shrink-0 text-[#7C6CF0]"
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#0B0A14]/70 p-4">
                  <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                    Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {quickViewProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#7C6CF0]/30 bg-[#7C6CF0]/10 px-2.5 py-1 text-[11px] font-medium text-[#C4B5FD]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <a
                  href={`/projects/${quickViewProject.slug}`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#7C6CF0] px-4 text-xs font-semibold text-white transition hover:bg-[#6C5CE7]"
                >
                  Full Case Study <ArrowUpRight size={14} />
                </a>
                <div className="flex items-center gap-2.5">
                  {quickViewProject.live && quickViewProject.live !== "#" && (
                    <a
                      href={quickViewProject.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-[#0B0A14] px-4 text-xs font-semibold text-white transition hover:border-[#7C6CF0] hover:text-[#7C6CF0]"
                    >
                      Live Demo <ExternalLink size={14} />
                    </a>
                  )}
                  {quickViewProject.github && (
                    <a
                      href={quickViewProject.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-[#0B0A14] px-4 text-xs font-semibold text-white transition hover:border-[#7C6CF0] hover:text-[#7C6CF0]"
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
      <footer className="border-t border-white/10 bg-[#0B0A14] py-6">
        <div className="mx-auto flex w-[min(1180px,calc(100%-32px))] flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <span className="font-mono text-[#7C6CF0]">&lt;/&gt;</span>
            <span>
              Krishnaraj <span className="text-[#7C6CF0]">R.</span>
            </span>
            <span className="ml-2 text-xs font-normal text-zinc-500">
              © {new Date().getFullYear()} All rights reserved.
            </span>
          </div>
          <a
            href="#top"
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#141322] text-zinc-300 transition hover:border-[#7C6CF0] hover:text-white"
          >
            <ArrowUp size={15} />
          </a>
        </div>
      </footer>
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { portfolio } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";

const navItems = [
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

function ButtonLink({ href, children, secondary = false, download }) {
  return (
    <a
      href={href}
      download={download}
      className={`professional-button ${secondary ? "professional-button-secondary" : ""}`}
    >
      {children}
    </a>
  );
}

function SectionHeader({ eyebrow, title, description }) {
  return (
    <div className="professional-section-header">
      <p className="professional-eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && (
        <p className="professional-section-description">{description}</p>
      )}
    </div>
  );
}

function OpportunityBanner() {
  return (
    <div className="professional-opportunity" role="status">
      <span className="professional-opportunity-dot" aria-hidden="true" />
      <strong>Open to Full Stack Developer opportunities</strong>
      <a href="#contact">
        Let&apos;s connect <ArrowUpRight size={14} />
      </a>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="professional-header">
      <div className="professional-container professional-header-inner">
        <a href="#top" className="professional-logo" aria-label="Go to top">
          KR<span>.</span>
        </a>
        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label={open ? "Close navigation" : "Open navigation"}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav
          className={`professional-nav ${open ? "professional-nav-open" : ""}`}
          aria-label="Main navigation"
        >
          {navItems.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <ButtonLink
            href="/images/Resume.pdf"
            download="Krishnaraj-R-Resume.pdf"
            secondary
          >
            Resume <ArrowUpRight size={15} />
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="professional-hero">
      <div className="professional-container professional-hero-grid">
        <div className="professional-hero-copy">
          <OpportunityBanner />
          <p className="professional-eyebrow">
            Full Stack Developer · Tamil Nadu, India
          </p>
          <h1>{portfolio.name}</h1>
          <p className="professional-lead">{portfolio.summary}</p>
          <div className="professional-actions">
            <ButtonLink href="#projects">
              View my projects <ArrowUpRight size={16} />
            </ButtonLink>
            <ButtonLink href={`mailto:${portfolio.email}`} secondary>
              Get in touch <Mail size={16} />
            </ButtonLink>
          </div>
          <div className="professional-socials">
            <a
              href="https://github.com/krishnaraj180"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={17} /> GitHub
            </a>
            <a
              href="https://linkedin.com/in/krishnaraj180"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={17} /> LinkedIn
            </a>
            <a href={`mailto:${portfolio.email}`}>
              <Mail size={17} /> {portfolio.email}
            </a>
          </div>
          <div className="professional-hero-stats" aria-label="Key highlights">
            {portfolio.heroStats.map(([value, label]) => (
              <div className="professional-hero-stat" key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="professional-hero-visual">
          <div className="professional-photo-wrap">
            <img
              src="/images/krishnaraj-portrait.png"
              alt={`${portfolio.name} portrait`}
            />
          </div>
          <div className="professional-profile-card">
            <span>Latest experience</span>
            <strong>{portfolio.experience[0].role}</strong>
            <small>
              {portfolio.experience[0].company} ·{" "}
              {portfolio.experience[0].location}
            </small>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section
      id="about"
      className="professional-section professional-section-muted"
    >
      <div className="professional-container">
        <SectionHeader
          eyebrow="About me"
          title="A practical developer focused on useful products."
          description={portfolio.summary}
        />
        <div className="professional-facts">
          {[
            ["Location", portfolio.location],
            ["Focus", portfolio.role],
            ["Education", "B.Tech Information Technology"],
          ].map(([label, value]) => (
            <div key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
        <div className="professional-workflow-grid" aria-label="Work process">
          {portfolio.workflow.map(([step, title, description]) => (
            <article className="professional-workflow-card" key={step}>
              <span className="professional-workflow-step">{step}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="professional-section">
      <div className="professional-container">
        <SectionHeader eyebrow="Experience" title="Professional experience" />
        <div className="professional-experience-layout">
          <article className="professional-experience-card">
            <div className="professional-experience-top">
              <div>
                <p className="professional-company">
                  {portfolio.experience[0].company}
                </p>
                <h3>{portfolio.experience[0].role}</h3>
              </div>
              <span>{portfolio.experience[0].period}</span>
            </div>
            <p className="professional-muted">
              {portfolio.experience[0].location}
            </p>
            <ul>
              {portfolio.experience[0].highlights.map((highlight) => (
                <li key={highlight}>
                  <Check size={16} />
                  {highlight}
                </li>
              ))}
            </ul>
          </article>
          <aside className="professional-certifications">
            <p className="professional-eyebrow">Certifications</p>
            {portfolio.certifications.map(([name, issuer, period]) => (
              <div className="professional-certification" key={name}>
                <strong>{name}</strong>
                <span>{issuer}</span>
                <small>{period}</small>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section
      id="skills"
      className="professional-section professional-section-muted"
    >
      <div className="professional-container">
        <SectionHeader
          eyebrow="Technical skills"
          title="Tools I use to build dependable products."
        />
        <div className="professional-skills-grid">
          {skills.map(([group, items]) => (
            <article className="professional-skill-group" key={group}>
              <h3>{group}</h3>
              <div>
                {items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const [filter, setFilter] = useState("All");
  const filters = useMemo(
    () => ["All", ...new Set(projects.map((project) => project.category))],
    [],
  );
  const visibleProjects = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter],
  );

  return (
    <section id="projects" className="professional-section">
      <div className="professional-container">
        <SectionHeader
          eyebrow="Selected work"
          title="Projects built with a focus on clarity and maintainability."
          description="A selection of interfaces and full stack applications from my portfolio."
        />
        <div
          className="professional-project-toolbar"
          aria-label="Filter projects"
        >
          <span>{visibleProjects.length} projects</span>
          <div
            className="professional-project-filters"
            role="group"
            aria-label="Project categories"
          >
            {filters.map((item) => (
              <button
                type="button"
                key={item}
                className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="professional-project-grid">
          {visibleProjects.map((project) => (
            <article className="professional-project-card" key={project.id}>
              <a href={`/projects/${project.slug}`}>
                <div className="professional-project-image">
                  <img
                    src={project.screenshot}
                    alt={project.name}
                    loading="lazy"
                  />
                </div>
                <div className="professional-project-content">
                  <div className="professional-project-meta">
                    <span>{project.category}</span>
                    <span>{project.projectType}</span>
                  </div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="professional-project-tags">
                    {project.stack.slice(0, 3).map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                  <span className="professional-project-link">
                    View case study <ArrowUpRight size={15} />
                  </span>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      className="professional-section professional-contact-section"
    >
      <div className="professional-container">
        <SectionHeader
          eyebrow="Contact"
          title="Have a project or opportunity in mind?"
          description="Tell me what you are building, where it is today and what a good outcome looks like. I will reply with a clear next step."
        />
        <div className="professional-contact-grid">
          <div className="professional-contact-details">
            <a href={`mailto:${portfolio.email}`}>
              <Mail size={18} />
              {portfolio.email}
            </a>
            <a href={`tel:${portfolio.phone.replace(/\s+/g, "")}`}>
              <Phone size={18} />
              {portfolio.phone}
            </a>
            <span>
              <MapPin size={18} />
              {portfolio.location}
            </span>
            <a
              href="https://github.com/krishnaraj180"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={18} />
              github.com/krishnaraj180
            </a>
            <a
              href="https://linkedin.com/in/krishnaraj180"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={18} />
              linkedin.com/in/krishnaraj180
            </a>
            <ButtonLink
              href="/images/Resume.pdf"
              download="Krishnaraj-R-Resume.pdf"
              secondary
            >
              Download resume <ArrowUpRight size={16} />
            </ButtonLink>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

export default function ProfessionalPortfolio() {
  return (
    <div className="professional-site">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="professional-footer">
        <div className="professional-container">
          <span>
            © {new Date().getFullYear()} {portfolio.name}
          </span>
          <span>{portfolio.role}</span>
        </div>
      </footer>
    </div>
  );
}

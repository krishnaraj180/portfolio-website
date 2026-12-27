"use client";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Github } from "lucide-react";
import ProjectGallery from "@/components/projects/ProjectGallery";
import ArchitectureDiagram from "@/components/projects/ArchitectureDiagram";
import MagneticButton from "@/components/motion/MagneticButton";

export default function ProjectCaseStudy({ project, previous, next }) {
  return (
    <main className="px-5 pb-24 pt-32 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[.18em]">
          <span className="text-[#0b5cff]">{project.category}</span>
          <span className="text-[#5b6785]">/</span>
          <span className="text-[#5b6785]">{project.status}</span>
        </div>
        <div className="mt-6 grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <div>
            <p className="font-mono text-xs text-[#5b6785]">
              Project / {project.id}
            </p>
            <h1 className="mt-4 text-5xl font-medium tracking-[-.06em] text-[#07102b] sm:text-7xl">
              {project.title}
              <span className="text-[#0b5cff]">.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#3d4766]">
              {project.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {project.live !== "#" && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="accent-bg inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
                >
                  Open live demo <ArrowUpRight size={15} />
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-700 px-5 py-3 text-sm text-[#07102b]"
                >
                  <Github size={15} />
                  Source code
                </a>
              )}
            </div>
          </div>
          <div>
            <ProjectGallery project={project} />
          </div>
        </div>
        <section className="mt-24 grid gap-8 border-t border-[#d5def5] pt-8 md:grid-cols-3">
          <Info label="Overview" value={project.overview} />
          <Info label="Target users" value={project.users} />
          <Info label="Verified outcome" value={project.outcomes} />
        </section>
        <section className="mt-24 grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <Eyebrow>01 / Product reasoning</Eyebrow>
            <h2 className="mt-3 text-4xl text-[#07102b]">Problem to solution.</h2>
          </div>
          <div className="space-y-8">
            <Info label="Problem" value={project.problem} />
            <Info label="Solution" value={project.solution} />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[.18em] text-[#0b5cff]">
                Key features
              </p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-[#3d4766]"
                  >
                    <Check size={15} className="text-[#0b5cff]" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <section className="mt-24 grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <Eyebrow>02 / Engineering</Eyebrow>
            <h2 className="mt-3 text-4xl text-[#07102b]">
              How the system is shaped.
            </h2>
          </div>
          <div>
            <ArchitectureDiagram nodes={project.architecture} />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {Object.entries(project.technologyGroups || {}).map(
                ([group, tech]) => (
                  <div key={group} className="border-t border-[#d5def5] pt-4">
                    <p className="font-mono text-[10px] uppercase tracking-[.16em] text-[#0b5cff]">
                      {group}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#3d4766]">
                      {tech.join(" · ")}
                    </p>
                  </div>
                ),
              )}
            </div>
          </div>
        </section>
        <section className="mt-24 grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <Eyebrow>03 / Technical challenges</Eyebrow>
            <h2 className="mt-3 text-4xl text-[#07102b]">
              Trade-offs, made explicit.
            </h2>
          </div>
          <div className="space-y-4">
            {project.challenges.length ? (
              project.challenges.map((challenge) => (
                <article
                  key={challenge.title}
                  className="rounded-2xl border border-[#d5def5] bg-white p-6"
                >
                  <h3 className="text-xl text-[#07102b]">{challenge.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#3d4766]">
                    <strong className="text-[#07102b]">Initial problem:</strong>{" "}
                    {challenge.problem}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-[#3d4766]">
                    <strong className="text-[#07102b]">Approach:</strong>{" "}
                    {challenge.approach}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-[#3d4766]">
                    <strong className="text-[#07102b]">Trade-off:</strong>{" "}
                    {challenge.tradeoff}
                  </p>
                </article>
              ))
            ) : (
              <p className="text-sm text-[#5b6785]">
                Challenge documentation is not available for this project yet.
              </p>
            )}
          </div>
        </section>
        <section className="mt-24 grid gap-8 border-t border-[#d5def5] pt-8 md:grid-cols-3">
          <Info
            label="Implementation decisions"
            value={project.decisions.join(" ")}
          />
          <Info label="Security & reliability" value={project.security} />
          <Info label="Testing" value={project.testing} />
        </section>
        <section className="mt-24 rounded-3xl border border-violet-300/20 bg-violet-300/10 p-8 sm:p-12">
          <Eyebrow>Build something with a similar shape</Eyebrow>
          <h2 className="mt-3 max-w-2xl text-4xl text-[#07102b]">
            Have a product or workflow that needs a thoughtful interface?
          </h2>
          <MagneticButton
            href="/start-project"
            className="accent-bg mt-7 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
          >
            Discuss your project <ArrowUpRight size={15} />
          </MagneticButton>
        </section>
        <nav
          className={`mt-16 grid gap-4 border-t border-[#d5def5] pt-6 ${
            previous && next ? "sm:grid-cols-3" : "sm:grid-cols-2"
          }`}
          aria-label="Project navigation"
        >
          <LinkCard
            href="/projects"
            label="Back to all projects"
            title="Selected work"
          />
          {previous && (
            <LinkCard
              href={`/projects/${previous.slug}`}
              label="Previous project"
              title={previous.name}
            />
          )}
          {next && (
            <LinkCard
              href={`/projects/${next.slug}`}
              label="Next project"
              title={next.name}
            />
          )}
        </nav>
      </div>
    </main>
  );
}
function Eyebrow({ children }) {
  return (
    <p className="font-mono text-[10px] uppercase tracking-[.18em] text-[#0b5cff]">
      {children}
    </p>
  );
}
function Info({ label, value }) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[.18em] text-[#0b5cff]">
        {label}
      </p>
      <p className="mt-3 text-sm leading-7 text-[#3d4766]">{value}</p>
    </div>
  );
}
function LinkCard({ href, label, title }) {
  return (
    <a
      href={href}
      className="glass flex flex-col justify-between p-5 text-left transition hover:-translate-y-0.5 hover:border-[#0b5cff]"
    >
      <span className="font-mono text-[10px] font-semibold uppercase tracking-[.15em] text-[#5b6785]">
        {label}
      </span>
      <p className="mt-3 text-lg font-bold text-[#07102b]">{title}</p>
    </a>
  );
}

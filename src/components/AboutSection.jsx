"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export default function AboutSection() {
  const exp = portfolio.experience[0];

  return (
    <section
      id="about"
      className="relative border-y border-[#1E293B] bg-[#F5F8FF]/60 py-20"
    >
      <div className="mx-auto w-[min(1240px,calc(100%-32px))]">
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          {/* Left: Editorial Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col"
          >
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0B5CFF]">
              About Me
            </p>
            <h2 className="mb-2 text-3xl font-extrabold tracking-tight text-[#07102B] sm:text-4xl">
              BEHIND THE CODE.
            </h2>
            <p className="mb-6 text-lg font-semibold text-[#0B5CFF]">
              Turning ideas into meaningful digital experiences.
            </p>

            <div className="max-w-2xl space-y-4 text-sm leading-relaxed text-[#475569]">
              <p className="m-0">
                I&apos;m Krishnaraj, a Full Stack Developer passionate about
                building modern, responsive, and interactive web experiences. I
                enjoy transforming ideas into functional digital products using
                React.js, Next.js, and the MERN stack.
              </p>
              <p className="m-0">
                My focus is on crafting clean user interfaces, structuring
                reusable components, building dependable REST APIs, and shipping
                full-stack applications from concept to deployment.
              </p>
            </div>
          </motion.div>

          {/* Right: Floating Glass Education & Experience Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-4"
          >
            <div className="rounded-2xl border border-[#1E293B] bg-[#FFFFFF]/75 p-5 shadow-xl backdrop-blur-xl transition hover:border-[#0B5CFF]/50">
              <div className="mb-2.5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B5CFF]/15 text-[#0B5CFF]">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <p className="m-0 text-[11px] font-bold uppercase tracking-wider text-[#0B5CFF]">
                    Education
                  </p>
                  <h3 className="m-0 text-base font-bold text-[#07102B]">
                    B.Tech – Information Technology
                  </h3>
                </div>
              </div>
              <p className="m-0 text-sm text-[#1E293B]">
                Anand Institute of Higher Technology
              </p>
              <p className="m-0 mt-1 text-xs font-semibold text-[#0B5CFF]">
                2022–2026 | CGPA: 8.00
              </p>
            </div>

            <div className="rounded-2xl border border-[#1E293B] bg-[#FFFFFF]/75 p-5 shadow-xl backdrop-blur-xl transition hover:border-[#0B5CFF]/50">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B5CFF]/15 text-[#0B5CFF]">
                    <Briefcase size={20} />
                  </div>
                  <div>
                    <p className="m-0 text-[11px] font-bold uppercase tracking-wider text-[#0B5CFF]">
                      Experience
                    </p>
                    <h3 className="m-0 text-base font-bold text-[#07102B]">
                      {exp.role}
                    </h3>
                  </div>
                </div>
                <span className="rounded-full border border-[#1E293B] bg-[#FFFFFF] px-3 py-1 text-[11px] font-semibold text-[#0B5CFF]">
                  {exp.company}
                </span>
              </div>
              <p className="m-0 text-xs leading-relaxed text-[#475569]">
                {exp.highlights[0]}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Process Row */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {portfolio.workflow.map(([step, title, desc]) => (
            <div
              key={step}
              className="flex h-full flex-col rounded-2xl border border-[#1E293B] bg-[#FFFFFF]/70 p-5 backdrop-blur-md transition hover:border-[#0B5CFF]/50"
            >
              <span className="mb-1.5 inline-block font-mono text-xs font-bold text-[#0B5CFF]">
                {step}
              </span>
              <h3 className="mb-1.5 text-sm font-bold text-[#07102B]">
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

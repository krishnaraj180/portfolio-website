"use client";

import { Mail, ArrowRight } from "lucide-react";
import { Caveat } from "next/font/google";
import { SiMongodb, SiNodedotjs, SiReact, SiTypescript } from "react-icons/si";

const caveat = Caveat({ subsets: ["latin"], weight: ["600", "700"] });

export default function HeroShowcase() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-white via-[#f5f8ff] to-[#e8f0ff] pt-8 pb-0 lg:h-[calc(100svh-74px)] lg:min-h-[540px]"
    >
      {/* Subtle dotted corner accents */}
      <div
        className="pointer-events-none absolute left-4 top-4 h-24 w-24 opacity-25"
        style={{
          backgroundImage: "radial-gradient(#0b5cff 1.5px, transparent 1.5px)",
          backgroundSize: "12px 12px",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-4 left-4 h-20 w-24 opacity-25"
        style={{
          backgroundImage: "radial-gradient(#0b5cff 1.5px, transparent 1.5px)",
          backgroundSize: "12px 12px",
        }}
        aria-hidden="true"
      />
      {/* Mobile blue diagonal accent */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[340px] bg-gradient-to-br from-[#0b5cff] via-[#0639b3] to-[#041b5c] sm:h-[400px] lg:hidden"
        style={{ clipPath: "polygon(0 22%, 100% 0, 100% 100%, 0% 100%)" }}
        aria-hidden="true"
      />
      {/* Desktop blue diagonal accent panel on the right */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] bg-gradient-to-br from-[#0b5cff] via-[#0639b3] to-[#041b5c] lg:block"
        style={{ clipPath: "polygon(18% 0, 100% 0, 100% 100%, 0% 100%)" }}
        aria-hidden="true"
      />
      {/* Two translucent diagonal stripes along the left edge of the blue panel */}
      <div
        className="pointer-events-none absolute inset-y-0 right-[43%] hidden w-10 -skew-x-[12deg] bg-[#0b5cff]/15 lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-[40.5%] hidden w-5 -skew-x-[12deg] bg-[#0b5cff]/25 lg:block"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid h-full w-[min(1180px,calc(100%-32px))] items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left Content */}
        <div className="z-10 pb-8 lg:pb-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-[#07102b] shadow-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            Available for Full Stack Developer Opportunities
          </div>

          <h1 className="mb-2 text-4xl font-extrabold tracking-tight text-[#07102b] sm:text-5xl lg:text-6xl">
            Krishnaraj{" "}
            <span className="relative inline-block text-[#0b5cff]">
              R
              <svg
                viewBox="0 0 60 12"
                className="absolute -bottom-1.5 left-0 w-full text-[#0b5cff]"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 9C18 3 42 3 58 8"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p className="mb-4 text-xl font-bold text-[#07102b] sm:text-2xl">
            <span className="text-[#0b5cff]">MERN</span> Stack Developer
          </p>
          <p className="mb-8 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base">
            I&apos;m Krishnaraj, a developer passionate about creating modern,
            responsive, and interactive digital experiences using the MERN
            stack.
          </p>

          <div className="mb-6 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#0b5cff] px-6 py-3 text-sm font-bold !text-white shadow-lg shadow-[#0b5cff]/25 transition hover:-translate-y-0.5 hover:bg-[#0948cc]"
            >
              View Projects <ArrowRight size={16} className="text-white" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#07102b]/25 bg-white px-6 py-3 text-sm font-semibold !text-[#07102b] transition hover:border-[#0b5cff] hover:!text-[#0b5cff]"
            >
              <Mail size={16} /> Contact Me
            </a>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex flex-wrap items-center gap-3">
              {[
                { name: "React", Icon: SiReact, color: "#0ea5e9" },
                { name: "Node.js", Icon: SiNodedotjs, color: "#16a34a" },
                { name: "TypeScript", Icon: SiTypescript, color: "#0b5cff" },
                { name: "MongoDB", Icon: SiMongodb, color: "#15803d" },
              ].map(({ name, Icon, color }) => (
                <span
                  key={name}
                  title={name}
                  aria-label={name}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-[#0b5cff]/40"
                >
                  <Icon size={22} color={color} aria-hidden="true" />
                </span>
              ))}
            </div>
            <div className="hidden h-px flex-1 bg-slate-300/80 sm:block" />
          </div>
        </div>

        {/* Right Portrait */}
        <div className="relative z-10 h-[320px] sm:h-[400px] lg:h-full">
          <div
            className="pointer-events-none absolute bottom-4 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-sky-300/35 blur-3xl"
            aria-hidden="true"
          />
          <img
            src="/hero-photo.png"
            alt="Krishnaraj R."
            className="absolute bottom-0 left-1/2 z-10 h-[94%] w-auto -translate-x-1/2 object-contain object-bottom drop-shadow-2xl"
          />
          <div className="pointer-events-none absolute right-2 top-6 z-20 hidden text-right sm:block">
            <div className="-rotate-10">
              <p
                className={`${caveat.className} m-0 text-[44px] font-bold leading-[0.95] text-white`}
              >
                Code
                <br />
                Build
                <br />
                Innovate
              </p>
              <svg
                viewBox="0 0 120 14"
                className="mt-1 ml-auto w-28 text-[#38bdf8]"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 10C36 3 84 3 116 9"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <p className="m-0 mt-4 font-mono text-[72px] font-bold leading-none text-sky-300/65">
              &lt;/&gt;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import { Mail, ArrowRight } from "lucide-react";
import { Caveat } from "next/font/google";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import MagneticLink from "@/components/MagneticLink";
import {
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiRedux,
  SiSocketdotio,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const caveat = Caveat({ subsets: ["latin"], weight: ["600", "700"] });

const SKILL_BUBBLES = [
  {
    name: "React",
    Icon: SiReact,
    color: "#0ea5e9",
    size: 72,
    mobileSize: 48,
    posClass: "left-[2%] top-[8%] lg:left-[-2%] lg:top-[12%]",
    depth: 18,
    duration: "6.4s",
    delay: "0s",
    mobile: true,
  },
  {
    name: "TypeScript",
    Icon: SiTypescript,
    color: "#0b5cff",
    size: 56,
    mobileSize: 42,
    posClass: "left-[6%] top-[44%] lg:left-[12%] lg:top-[29%]",
    depth: 12,
    duration: "5.6s",
    delay: "-1.2s",
    mobile: true,
  },
  {
    name: "Node.js",
    Icon: SiNodedotjs,
    color: "#16a34a",
    size: 66,
    mobileSize: 46,
    posClass: "left-[14%] bottom-[10%] lg:left-[-4%] lg:top-[45%] lg:bottom-auto",
    depth: 22,
    duration: "7.2s",
    delay: "-2.1s",
    mobile: true,
  },
  {
    name: "Redux",
    Icon: SiRedux,
    color: "#764abc",
    size: 52,
    mobileSize: 40,
    posClass: "lg:left-[10%] lg:top-[63%]",
    depth: 14,
    duration: "6.0s",
    delay: "-0.8s",
    mobile: false,
  },
  {
    name: "Tailwind CSS",
    Icon: SiTailwindcss,
    color: "#06b6d4",
    size: 58,
    mobileSize: 42,
    posClass: "lg:left-[-1%] lg:top-[79%]",
    depth: 16,
    duration: "6.8s",
    delay: "-3.0s",
    mobile: false,
  },
  {
    name: "Next.js",
    Icon: SiNextdotjs,
    color: "#07102b",
    size: 62,
    mobileSize: 46,
    posClass: "right-[4%] top-[16%] lg:right-[14%] lg:top-[54%]",
    depth: 20,
    duration: "6.6s",
    delay: "-1.5s",
    mobile: true,
  },
  {
    name: "MongoDB",
    Icon: SiMongodb,
    color: "#15803d",
    size: 68,
    mobileSize: 48,
    posClass: "right-[6%] bottom-[14%] lg:right-[2%] lg:top-[64%] lg:bottom-auto",
    depth: 15,
    duration: "7.0s",
    delay: "-0.4s",
    mobile: true,
  },
  {
    name: "JavaScript",
    Icon: SiJavascript,
    color: "#ca8a04",
    size: 54,
    mobileSize: 40,
    posClass: "lg:right-[17%] lg:top-[77%]",
    depth: 13,
    duration: "5.8s",
    delay: "-2.6s",
    mobile: false,
  },
  {
    name: "Socket.IO",
    Icon: SiSocketdotio,
    color: "#07102b",
    size: 48,
    mobileSize: 38,
    posClass: "lg:right-[3%] lg:top-[84%]",
    depth: 11,
    duration: "6.2s",
    delay: "-1.9s",
    mobile: false,
  },
];

export default function HeroShowcase() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const roleTimer = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % 2);
    }, 2500);

    return () => window.clearInterval(roleTimer);
  }, [reducedMotion]);

  function handleMouseMove(e) {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x, y });
  }

  function handleMouseLeave() {
    setParallax({ x: 0, y: 0 });
  }

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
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
          <div className="glass mb-6 inline-flex items-center gap-2 !rounded-full px-4 py-1.5 text-xs font-semibold text-[#07102b]">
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
          <div className="relative mb-5 h-[3.75rem] w-full overflow-hidden sm:h-10" aria-hidden="true">
            {reducedMotion ? (
              <p className="m-0 flex h-full items-center text-base font-bold leading-tight text-[#07102b] sm:text-xl">
                <span className="text-[#0b5cff]">MERN</span>&nbsp;Stack &amp;&nbsp;
                <span className="text-[#0b5cff]">Frontend</span>&nbsp;Developer
              </p>
            ) : (
              <AnimatePresence initial={false} mode="wait">
                <motion.p
                  key={roleIndex}
                  initial={{ opacity: 0, y: "100%" }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: "-100%" }}
                  transition={{ duration: 0.45, ease: "easeInOut" }}
                  className="absolute inset-0 m-0 flex items-center text-base font-bold leading-tight text-[#07102b] sm:text-xl"
                >
                  {roleIndex === 0 ? (
                    <>
                      <span className="text-[#0b5cff]">MERN</span>&nbsp;Stack
                      Developer
                    </>
                  ) : (
                    <>
                      <span className="text-[#0b5cff]">Frontend</span>&nbsp;
                      Developer
                    </>
                  )}
                </motion.p>
              </AnimatePresence>
            )}
          </div>
          <span className="sr-only">
            MERN Stack Developer. Frontend Developer.
          </span>
          <p className="mb-8 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base">
            I&apos;m Krishnaraj, a developer passionate about creating modern,
            responsive, and interactive digital experiences using the MERN
            stack.
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <MagneticLink
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#0b5cff] px-6 py-3 text-sm font-bold !text-white shadow-lg shadow-[#0b5cff]/25 transition hover:bg-[#0948cc]"
            >
              View Projects <ArrowRight size={16} className="text-white" />
            </MagneticLink>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#07102b]/25 bg-white px-6 py-3 text-sm font-semibold !text-[#07102b] transition hover:border-[#0b5cff] hover:!text-[#0b5cff]"
            >
              <Mail size={16} /> Contact Me
            </a>
          </div>
        </div>

        {/* Right Portrait with Floating 3D Glass Skill Bubbles */}
        <div className="relative z-10 h-[340px] sm:h-[420px] lg:h-full">
          <div
            className="pointer-events-none absolute bottom-4 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-sky-300/35 blur-3xl"
            aria-hidden="true"
          />
          <Image
            src="/hero-photo.png"
            alt="Krishnaraj R."
            width={1165}
            height={1350}
            sizes="(max-width: 1024px) 288px, 420px"
            priority
            className="absolute bottom-0 left-1/2 z-10 h-[94%] w-auto -translate-x-1/2 object-contain object-bottom drop-shadow-2xl"
          />

          {/* Floating 3D Glass Skill Bubbles */}
          {SKILL_BUBBLES.map(
            ({
              name,
              Icon,
              color,
              size,
              mobileSize,
              posClass,
              depth,
              duration,
              delay,
              mobile,
            }) => (
              <div
                key={name}
                className={`absolute z-20 ${mobile ? "block" : "hidden lg:block"} ${posClass}`}
                style={{
                  transform: reducedMotion
                    ? "none"
                    : `translate3d(${parallax.x * depth}px, ${parallax.y * depth}px, 0)`,
                  transition: "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <div
                  className="skill-bubble-float"
                  style={{
                    animationDuration: duration,
                    animationDelay: delay,
                  }}
                >
                  <button
                    type="button"
                    aria-label={name}
                    className="skill-bubble skill-bubble-item focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5cff]"
                    style={{
                      width: `${size}px`,
                      height: `${size}px`,
                      "--bubble-mobile-size": `${mobileSize}px`,
                    }}
                  >
                    <Icon
                      size={Math.round(size * 0.44)}
                      color={color}
                      aria-hidden="true"
                      className="max-h-[46%] max-w-[46%]"
                    />
                    <span className="skill-bubble-label">{name}</span>
                  </button>
                </div>
              </div>
            ),
          )}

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

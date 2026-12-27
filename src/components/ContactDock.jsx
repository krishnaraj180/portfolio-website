"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { portfolio } from "@/data/portfolio";

export default function ContactDock() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [copiedKey, setCopiedKey] = useState("");

  function handleCopy(key, value) {
    navigator.clipboard?.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(""), 2000);
  }

  const telHref = `tel:${portfolio.phone.replace(/\s+/g, "")}`;

  const items = [
    {
      key: "email",
      label: "Email",
      value: portfolio.email,
      href: `mailto:${portfolio.email}`,
      Icon: Mail,
      color: "from-[#0b5cff] to-[#2563eb]",
      copyValue: portfolio.email,
    },
    {
      key: "phone",
      label: "Phone",
      value: portfolio.phone,
      href: telHref,
      Icon: Phone,
      color: "from-[#0639b3] to-[#0b5cff]",
      copyValue: portfolio.phone,
    },
    {
      key: "location",
      label: "Location",
      value: portfolio.location,
      href: null,
      Icon: MapPin,
      color: "from-[#0284c7] to-[#0b5cff]",
      copyValue: null,
    },
    {
      key: "github",
      label: "GitHub",
      value: "github.com/krishnaraj180",
      href: "https://github.com/krishnaraj180",
      external: true,
      Icon: Github,
      color: "from-[#1e293b] to-[#07102b]",
      copyValue: null,
    },
    {
      key: "linkedin",
      label: "LinkedIn",
      value: "linkedin.com/in/krishnaraj180",
      href: "https://linkedin.com/in/krishnaraj180",
      external: true,
      Icon: Linkedin,
      color: "from-[#0a66c2] to-[#004182]",
      copyValue: null,
    },
  ];

  function getScale(index) {
    if (activeIndex === null) return 1;
    const distance = Math.abs(activeIndex - index);
    if (distance === 0) return 1.3;
    if (distance === 1) return 1.13;
    return 1;
  }

  function getLift(index) {
    if (activeIndex === null) return 0;
    const distance = Math.abs(activeIndex - index);
    if (distance === 0) return -8;
    if (distance === 1) return -3;
    return 0;
  }

  return (
    <div className="mb-10 flex flex-col items-center text-center">
      <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3.5 py-1 text-[11px] font-semibold text-emerald-700 shadow-sm backdrop-blur-md">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>
        Open to opportunities
      </span>

      <h3 className="m-0 mb-7 text-2xl font-extrabold tracking-tight text-[#07102b] sm:text-3xl">
        Let&apos;s connect
      </h3>

      <div className="relative inline-flex max-w-full flex-col items-center">
        {/* Soft animated blue and violet glow behind the dock */}
        <motion.div
          animate={{ opacity: [0.45, 0.72, 0.45], scale: [0.96, 1.04, 0.96] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -inset-x-6 -inset-y-3 rounded-full bg-gradient-to-r from-[#0b5cff]/25 via-violet-400/25 to-cyan-400/25 blur-2xl"
          aria-hidden="true"
        />

        {/* Floating Glass Dock Pill Bar */}
        <div
          onMouseLeave={() => setActiveIndex(null)}
          className="relative z-10 inline-flex max-w-full items-end justify-center gap-2 rounded-full border border-white/90 bg-white/55 px-3 py-2.5 shadow-[0_14px_40px_rgba(11,92,255,0.16),0_2px_8px_rgba(7,16,43,0.06)] backdrop-blur-[20px] sm:gap-4 sm:px-5 sm:py-3"
          role="toolbar"
          aria-label="Contact links dock"
        >
          {items.map((item, index) => {
            const { key, label, value, href, external, Icon, color, copyValue } =
              item;
            const isActive = activeIndex === index;
            const isCopied = copiedKey === key;

            const iconButtonContent = (
              <motion.span
                animate={{ scale: getScale(index), y: getLift(index) }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                className={`relative flex h-11 w-11 items-center justify-center rounded-full border border-white/80 bg-gradient-to-br ${color} text-white shadow-[inset_0_1px_2px_rgba(255,255,255,0.5),0_8px_20px_rgba(11,92,255,0.22)] sm:h-12 sm:w-12`}
              >
                <Icon size={20} aria-hidden="true" />
              </motion.span>
            );

            return (
              <div
                key={key}
                className="relative flex flex-col items-center"
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onBlur={() => setActiveIndex(null)}
              >
                {/* Glass Tooltip Above Icon (Desktop / Hover / Focus) */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.94 }}
                      transition={{ duration: 0.16 }}
                      className="pointer-events-auto absolute bottom-[calc(100%+18px)] left-1/2 z-30 hidden -translate-x-1/2 whitespace-nowrap rounded-2xl border border-white/90 bg-white/85 px-3.5 py-2 text-left shadow-[0_10px_28px_rgba(11,92,255,0.18)] backdrop-blur-xl sm:flex sm:items-center sm:gap-2.5"
                    >
                      <div>
                        <p className="m-0 text-[10px] font-bold uppercase tracking-[0.12em] text-[#5b6785]">
                          {label}
                        </p>
                        <p className="m-0 text-xs font-bold text-[#07102b]">
                          {isCopied ? "Copied!" : value}
                        </p>
                      </div>
                      {copyValue && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleCopy(key, copyValue);
                          }}
                          aria-label={`Copy ${label}`}
                          className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5cff] ${
                            isCopied
                              ? "border-emerald-200 bg-emerald-50 text-emerald-600"
                              : "border-slate-200 bg-white text-[#07102b] hover:border-[#0b5cff] hover:text-[#0b5cff]"
                          }`}
                        >
                          {isCopied ? (
                            <Check size={13} aria-hidden="true" />
                          ) : (
                            <Copy size={13} aria-hidden="true" />
                          )}
                        </button>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                {href ? (
                  <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                    aria-label={`${label}: ${value}`}
                    className="rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5cff] focus-visible:ring-offset-2"
                  >
                    {iconButtonContent}
                  </a>
                ) : (
                  <button
                    type="button"
                    aria-label={`${label}: ${value}`}
                    className="rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5cff] focus-visible:ring-offset-2"
                  >
                    {iconButtonContent}
                  </button>
                )}

                {/* Small visible label on touch/mobile screens */}
                <span className="mt-1.5 text-[10px] font-semibold text-[#07102b] sm:hidden">
                  {isCopied ? "Copied!" : label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Compact mobile copy hint for Email & Phone */}
        <div className="mt-3 flex items-center gap-2 sm:hidden">
          <button
            type="button"
            onClick={() => handleCopy("email", portfolio.email)}
            className="glass-pill inline-flex items-center gap-1 px-3 py-1 text-[11px] font-semibold text-[#07102b]"
          >
            {copiedKey === "email" ? (
              <Check size={11} className="text-emerald-600" />
            ) : (
              <Copy size={11} className="text-[#0b5cff]" />
            )}
            {copiedKey === "email" ? "Email copied!" : "Copy email"}
          </button>
          <button
            type="button"
            onClick={() => handleCopy("phone", portfolio.phone)}
            className="glass-pill inline-flex items-center gap-1 px-3 py-1 text-[11px] font-semibold text-[#07102b]"
          >
            {copiedKey === "phone" ? (
              <Check size={11} className="text-emerald-600" />
            ) : (
              <Copy size={11} className="text-[#0b5cff]" />
            )}
            {copiedKey === "phone" ? "Phone copied!" : "Copy phone"}
          </button>
        </div>
      </div>
    </div>
  );
}

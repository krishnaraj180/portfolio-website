"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const STORAGE_KEY = "krishnaraj_intro_seen";

export default function IntroLoader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [wiping, setWiping] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion || sessionStorage.getItem(STORAGE_KEY) === "1") {
      setVisible(false);
      return;
    }

    const start = performance.now();
    const duration = 3600;
    let frameId;

    function tick(now) {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        frameId = requestAnimationFrame(tick);
      } else {
        setWiping(true);
      }
    }

    frameId = requestAnimationFrame(tick);

    const finishTimer = setTimeout(() => {
      sessionStorage.setItem(STORAGE_KEY, "1");
      setVisible(false);
    }, 4500);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(finishTimer);
    };
  }, []);

  function handleSkip() {
    sessionStorage.setItem(STORAGE_KEY, "1");
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#f4f7fe] px-6"
          role="status"
          aria-label="Loading portfolio"
        >
          <button
            type="button"
            onClick={handleSkip}
            className="absolute right-6 top-6 z-20 rounded-full border border-slate-300 bg-white px-4 py-1.5 text-xs font-semibold text-[#07102b] shadow-sm transition hover:border-[#0b5cff] hover:text-[#0b5cff]"
          >
            Skip
          </button>

          <div className="relative z-10 text-center">
            <div className="overflow-hidden">
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <img
                  src="/kr-logo.svg"
                  alt="Krishnaraj R."
                  className="mx-auto h-20 w-auto sm:h-24"
                />
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="mt-2 text-sm font-semibold tracking-wide text-slate-600 sm:text-base"
            >
              MERN Stack Developer
            </motion.p>

            <div className="mx-auto mt-6 w-56">
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full bg-[#0b5cff] transition-all duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="mt-2 font-mono text-xs font-bold text-[#0b5cff]">
                {progress}%
              </p>
            </div>
          </div>

          {/* Blue diagonal wipe panel */}
          {wiping && (
            <motion.div
              initial={{ x: "-120%" }}
              animate={{ x: "120%" }}
              transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
              className="pointer-events-none fixed inset-y-0 left-0 z-30 w-[130vw] -skew-x-12 bg-gradient-to-r from-[#0b5cff] via-[#0639b3] to-[#041b5c]"
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

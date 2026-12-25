"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Send, Sparkles, X } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";

const SUGGESTED_QUESTIONS = [
  "Tell me about CollabBoard",
  "What is his tech stack?",
  "Codework.ai internship details",
  "How can I contact Krishnaraj?",
];

function getVerifiedAnswer(query) {
  const q = query.toLowerCase();

  if (q.includes("collabboard") || q.includes("collab")) {
    const collab = projects.find((p) => p.id === "collabboard");
    return `${collab.name} (${collab.projectType}): ${collab.description} Built with ${collab.stack.join(", ")}. Key features include ${collab.features.join(", ")}.`;
  }

  if (q.includes("skill") || q.includes("stack") || q.includes("tech")) {
    const summary = skills
      .map(([group, items]) => `${group}: ${items.join(", ")}`)
      .join(" | ");
    return `Krishnaraj's verified technical stack — ${summary}.`;
  }

  if (q.includes("intern") || q.includes("codework") || q.includes("experience")) {
    const exp = portfolio.experience[0];
    return `${exp.role} at ${exp.company} (${exp.location}, ${exp.period}). Highlights: ${exp.highlights.join(" ")}`;
  }

  if (q.includes("education") || q.includes("degree") || q.includes("college")) {
    return `Krishnaraj is a B.Tech Information Technology graduate (2026) with an 8.00 CGPA, focused on full stack development with the MERN ecosystem.`;
  }

  if (q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("hire")) {
    return `You can reach ${portfolio.name} at ${portfolio.email} or ${portfolio.phone} (${portfolio.location}). You can also download his resume or use the contact form on this page.`;
  }

  if (q.includes("project")) {
    const names = projects.slice(0, 6).map((p) => p.name).join(", ");
    return `Krishnaraj has built ${projects.length} documented projects including ${names}. CollabBoard, HealthLog, NPM Registry Clone, Expense Tracker, Google Maps Clone, and Milk Management System are featured.`;
  }

  return `I'm Ask Krish AI (Demo Mode — powered by verified portfolio data). Ask me about Krishnaraj's projects (like CollabBoard), tech stack, Codework.ai internship, education, or contact details!`;
}

export default function AskKrishAI() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! I'm Ask Krish AI. Ask me anything about Krishnaraj's projects, MERN stack skills, Codework.ai internship, or contact info.",
    },
  ]);

  function handleSend(text) {
    const trimmed = (text ?? input).trim();
    if (!trimmed) return;
    const reply = getVerifiedAnswer(trimmed);
    setMessages((prev) => [
      ...prev,
      { role: "user", text: trimmed },
      { role: "assistant", text: reply },
    ]);
    if (!text) setInput("");
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="mb-3 w-[min(360px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-white/15 bg-[#141322] shadow-2xl"
            role="dialog"
            aria-label="Ask Krish AI Assistant"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#1C1A2E] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#7C6CF0] text-white">
                  <Bot size={16} />
                </span>
                <div>
                  <p className="m-0 text-sm font-bold text-[#F5EBD8]">Ask Krish AI</p>
                  <p className="m-0 text-[11px] text-[#B9AEB1]">Demo Mode · Verified Data</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI Assistant"
                className="rounded-lg p-1 text-[#B9AEB1] hover:bg-white/10 hover:text-[#F5EBD8]"
              >
                <X size={18} />
              </button>
            </div>

            <div className="max-h-72 space-y-3 overflow-y-auto p-4 text-sm">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`rounded-xl px-3.5 py-2.5 leading-relaxed ${
                    msg.role === "user"
                      ? "ml-8 bg-[#7C6CF0] text-white"
                      : "mr-4 border border-white/10 bg-[#0B0A14] text-zinc-200"
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 border-t border-[#F5EBD8]/10 px-4 py-2.5">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => handleSend(q)}
                  className="rounded-full border border-[#7C6CF0]/40 bg-[#0B0A14] px-2.5 py-1 text-[11px] font-medium text-[#9D8DF1] transition hover:bg-[#7C6CF0] hover:text-white"
                >
                  {q}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2 border-t border-[#F5EBD8]/10 bg-[#210810] p-2.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills..."
                className="w-full rounded-lg bg-[#17090F] px-3 py-2 text-xs text-[#F5EBD8] placeholder-[#B9AEB1] outline-none focus:ring-1 focus:ring-[#D5FF35]"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#7C6CF0] text-white transition hover:bg-[#6C5CE7]"
              >
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full bg-[#7C6CF0] px-4 py-3 text-sm font-bold text-white shadow-lg shadow-[#7C6CF0]/30 transition hover:-translate-y-0.5 hover:bg-[#6C5CE7]"
        aria-label="Toggle Ask Krish AI"
      >
        <Sparkles size={16} />
        <span>Ask Krish AI</span>
      </button>
    </div>
  );
}

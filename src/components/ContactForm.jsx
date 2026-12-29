"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { portfolio } from "@/data/portfolio";

const inputVariant = {
  hidden: { opacity: 0, y: 15 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.06,
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [toast, setToast] = useState(null);
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  function validateField(name, value) {
    if (
      name === "name" &&
      (!value.trim() || !/^[A-Za-z]+(?:\s+[A-Za-z]+)*$/.test(value.trim()))
    ) {
      return "Enter a valid name using alphabets only";
    }

    if (name === "email") {
      const email = value.trim().toLowerCase();
      if (!email || !/^[^\s@]+@gmail\.com$/.test(email)) {
        return "Enter a valid Gmail address (name@gmail.com)";
      }
    }

    if (name === "phone" && value && !/^\d{10}$/.test(value)) {
      return "Enter a 10-digit phone number";
    }

    if (name === "budget" && value && !/^\d+$/.test(value)) {
      return "Enter numbers only";
    }

    if (name === "message" && value.trim().length < 10) {
      return "Enter at least 10 characters about your project";
    }

    return "";
  }

  function normalizeField(field) {
    if (field.name === "email") {
      field.value = field.value.trim().toLowerCase();
    }
    if (field.name === "phone") {
      field.value = field.value.replace(/\D/g, "").slice(0, 10);
    }
    if (field.name === "budget") {
      field.value = field.value.replace(/\D/g, "");
    }
  }

  function handleFieldBlur(event) {
    const field = event.currentTarget;
    normalizeField(field);
    setErrors((current) => ({
      ...current,
      [field.name]: validateField(field.name, field.value),
    }));
  }

  function handleFieldChange(event) {
    const field = event.currentTarget;
    if (field.name === "name") {
      field.value = field.value.replace(/[^A-Za-z\s]/g, "");
    }
    if (field.name === "email") {
      field.value = field.value.toLowerCase();
    }
    if (field.name === "phone") {
      field.value = field.value.replace(/\D/g, "").slice(0, 10);
    }
    if (field.name === "budget") {
      field.value = field.value.replace(/\D/g, "");
    }

    if (errors[field.name]) {
      setErrors((current) => ({
        ...current,
        [field.name]: validateField(field.name, field.value),
      }));
    }
  }

  function handleDigitsPaste(event) {
    event.preventDefault();
    const field = event.currentTarget;
    const pastedDigits = event.clipboardData.getData("text").replace(/\D/g, "");
    const start = field.selectionStart ?? field.value.length;
    const end = field.selectionEnd ?? field.value.length;
    const nextValue = `${field.value.slice(0, start)}${pastedDigits}${field.value.slice(end)}`.replace(
      /\D/g,
      "",
    );
    field.value =
      field.maxLength > 0 ? nextValue.slice(0, field.maxLength) : nextValue;
    field.dispatchEvent(new Event("input", { bubbles: true }));
    if (errors[field.name]) {
      setErrors((current) => ({
        ...current,
        [field.name]: validateField(field.name, field.value),
      }));
    }
  }

  function handlePhoneBeforeInput(event) {
    if (event.data && /\D/.test(event.data)) {
      event.preventDefault();
    }
  }

  function handleNamePaste(event) {
    event.preventDefault();
    const field = event.currentTarget;
    const pastedLetters = event.clipboardData
      .getData("text")
      .replace(/[^A-Za-z\s]/g, "");
    const start = field.selectionStart ?? field.value.length;
    const end = field.selectionEnd ?? field.value.length;
    field.value = `${field.value.slice(0, start)}${pastedLetters}${field.value.slice(end)}`
      .replace(/[^A-Za-z\s]/g, "");
    field.dispatchEvent(new Event("input", { bubbles: true }));
  }

  function handleNameBeforeInput(event) {
    if (event.data && /[^A-Za-z\s]/.test(event.data)) {
      event.preventDefault();
    }
  }

  function validateForm(form) {
    const emailField = form.elements.email;
    const phoneField = form.elements.phone;
    const budgetField = form.elements.budget;
    const nameField = form.elements.name;
    const messageField = form.elements.message;
    normalizeField(emailField);
    normalizeField(phoneField);
    normalizeField(budgetField);
    const nextErrors = {
      name: validateField("name", nameField.value),
      email: validateField("email", emailField.value),
      phone: validateField("phone", phoneField.value),
      budget: validateField("budget", budgetField.value),
      message: validateField("message", messageField.value),
    };
    setErrors(nextErrors);
    return !Object.values(nextErrors).some(Boolean);
  }

  function showToast(type, message, actionHref = null) {
    setToast({ type, message, actionHref });
    setTimeout(() => setToast(null), 5000);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("sending");
    const form = event.currentTarget;

    if (!validateForm(form)) {
      setStatus("idle");
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success !== true) {
        throw new Error(result.message || "Submission failed");
      }

      form.reset();
      setStatus("success");
      showToast(
        "success",
        "Thanks — your inquiry is on its way. I'll be in touch soon.",
      );
      setTimeout(() => setStatus("idle"), 3000);
    } catch (error) {
      setStatus("error");
      const formData = new FormData(form);
      const mailtoBody = [
        `Name: ${formData.get("name") || ""}`,
        `Email: ${formData.get("email") || ""}`,
        `Phone: ${formData.get("phone") || ""}`,
        `Project type: ${formData.get("projectType") || ""}`,
        `Budget: ${formData.get("budget") || ""}`,
        `Timeline: ${formData.get("timeline") || ""}`,
        "",
        `Project details:\n${formData.get("message") || ""}`,
      ].join("\n");
      const mailtoHref = `mailto:${portfolio.email}?subject=${encodeURIComponent(
        "New portfolio inquiry",
      )}&body=${encodeURIComponent(mailtoBody)}`;
      showToast(
        "error",
        error.message || "Email delivery is unavailable right now.",
        mailtoHref,
      );
      setTimeout(() => setStatus("idle"), 3000);
    }
  }

  const fields = [
    {
      label: "Your name",
      id: "contact-name",
      name: "name",
      type: "text",
      autoComplete: "name",
      required: true,
      maxLength: 100,
      placeholder: "Jane Smith",
    },
    {
      label: "Email address",
      id: "contact-email",
      name: "email",
      type: "email",
      autoComplete: "email",
      required: true,
      maxLength: 254,
      placeholder: "jane@example.com",
    },
    {
      label: "Phone number",
      id: "contact-phone",
      name: "phone",
      type: "tel",
      inputMode: "numeric",
      autoComplete: "tel",
      required: false,
      maxLength: 10,
      placeholder: "9876543210",
    },
  ];

  const inputClasses =
    "form-control accent-input mt-2 w-full rounded-xl border border-[#d5def5] bg-[#f7f9ff] px-4 py-3 text-sm text-[#07102b] outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-[#0b5cff] focus:bg-white focus:shadow-[0_0_0_3px_rgba(11,92,255,0.12)]";

  return (
    <div className="grid overflow-hidden rounded-[24px] bg-white shadow-[0_20px_50px_-15px_rgba(11,92,255,0.18)] lg:grid-cols-[0.85fr_1.15fr]">
      {/* Left Blue Gradient Panel */}
      <div className="flex flex-col justify-between bg-gradient-to-br from-[#0a4ff0] to-[#04184f] p-8 text-white sm:p-10">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-sky-200">
            GET IN TOUCH
          </p>
          <h3 className="m-0 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Let&apos;s build something great together.
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-blue-100">
            Share a few details about the opportunity or project and I&apos;ll
            reply by email.
          </p>
        </div>

        <div className="mt-8 space-y-4 text-sm">
          <a
            href={`mailto:${portfolio.email}`}
            className="flex items-center gap-3 text-blue-100 transition hover:text-white"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
              <Mail size={16} />
            </span>
            <span>{portfolio.email}</span>
          </a>
          <a
            href="https://github.com/krishnaraj180"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 text-blue-100 transition hover:text-white"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
              <Github size={16} />
            </span>
            <span>github.com/krishnaraj180</span>
          </a>
          <a
            href="https://linkedin.com/in/krishnaraj180"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 text-blue-100 transition hover:text-white"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
              <Linkedin size={16} />
            </span>
            <span>linkedin.com/in/krishnaraj180</span>
          </a>
        </div>
      </div>

      {/* Right White Form Panel */}
      <motion.form
        ref={formRef}
        action="/api/contact"
        method="POST"
        onSubmit={handleSubmit}
        noValidate
        aria-busy={status === "sending"}
        className="bg-white p-6 sm:p-8 lg:p-10"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
      >
      {/* Honeypot spam trap */}
      <input
        type="text"
        name="_honey"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <motion.h3
        variants={inputVariant}
        custom={0}
        className="text-xl font-bold text-[#07102b]"
      >
        Let&apos;s start a conversation
      </motion.h3>
      <motion.p
        variants={inputVariant}
        custom={1}
        className="mt-1.5 text-sm leading-6 text-[#3d4766]"
      >
        Fill out the form below and I&apos;ll get back to you shortly.
      </motion.p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {/* Name, email & phone */}
        {fields.map((f, i) => (
          <motion.label
            key={f.id}
            variants={inputVariant}
            custom={i + 2}
            className="text-sm font-semibold text-[#07102b]"
          >
            <span>
              {f.label}
              {!f.required && (
                <span className="font-normal text-[#5b6785]"> (optional)</span>
              )}
            </span>
            <input
              id={f.id}
              name={f.name}
              type={f.type}
              inputMode={f.inputMode}
              autoComplete={f.autoComplete}
              required={f.required}
              maxLength={f.maxLength}
              placeholder={f.placeholder}
              className={inputClasses}
              aria-invalid={Boolean(errors[f.name])}
              onBlur={handleFieldBlur}
              onChange={handleFieldChange}
              {...(f.name === "phone"
                ? {
                    inputMode: "numeric",
                    onBeforeInput: handlePhoneBeforeInput,
                    onPaste: handleDigitsPaste,
                  }
                : f.name === "name"
                  ? {
                      onBeforeInput: handleNameBeforeInput,
                      onPaste: handleNamePaste,
                    }
                : {})}
            />
            {errors[f.name] && (
              <span role="alert" className="mt-1 block text-xs font-normal text-red-600">
                {errors[f.name]}
              </span>
            )}
          </motion.label>
        ))}

        {/* Project type */}
        <motion.label
          variants={inputVariant}
          custom={5}
          className="text-sm font-semibold text-[#07102b]"
        >
          <span>What do you need?</span>
          <select
            id="contact-project-type"
            name="projectType"
            defaultValue="Portfolio website"
            className={inputClasses}
          >
            <option>Portfolio website</option>
            <option>Web application</option>
            <option>React application</option>
            <option>Full stack application</option>
            <option>Website redesign</option>
            <option>Other project</option>
          </select>
        </motion.label>

        {/* Budget */}
        <motion.label
          variants={inputVariant}
          custom={6}
          className="text-sm font-semibold text-[#07102b]"
        >
          <span>
            Budget range <span className="font-normal text-[#5b6785]">(optional)</span>
          </span>
          <input
            id="contact-budget"
            name="budget"
            type="text"
            inputMode="numeric"
            placeholder="e.g. ₹25,000 — ₹50,000"
            className={inputClasses}
            aria-invalid={Boolean(errors.budget)}
            onBeforeInput={handlePhoneBeforeInput}
            onBlur={handleFieldBlur}
            onChange={handleFieldChange}
            onPaste={handleDigitsPaste}
          />
          {errors.budget && (
            <span role="alert" className="mt-1 block text-xs font-normal text-red-600">
              {errors.budget}
            </span>
          )}
        </motion.label>

        {/* Timeline */}
        <motion.label
          variants={inputVariant}
          custom={7}
          className="text-sm font-semibold text-[#07102b]"
        >
          <span>
            Target timeline <span className="font-normal text-[#5b6785]">(optional)</span>
          </span>
          <select
            id="contact-timeline"
            name="timeline"
            defaultValue=""
            className={inputClasses}
          >
            <option value="">Not decided yet</option>
            <option>Within 2 weeks</option>
            <option>Within 1 month</option>
            <option>1–3 months</option>
            <option>Flexible</option>
          </select>
        </motion.label>

        {/* Message */}
        <motion.label
          variants={inputVariant}
          custom={8}
          className="text-sm font-semibold text-[#07102b] sm:col-span-2"
        >
          <span>Project details</span>
          <textarea
            id="contact-message"
            name="message"
            required
            minLength={10}
            maxLength={2000}
            rows={5}
            placeholder="What are you hoping to build?"
            className={`${inputClasses} resize-y`}
            aria-invalid={Boolean(errors.message)}
            onBlur={handleFieldBlur}
            onChange={handleFieldChange}
          />
          {errors.message && (
            <span role="alert" className="mt-1 block text-xs font-normal text-red-600">
              {errors.message}
            </span>
          )}
        </motion.label>
      </div>

      {/* Submit button */}
      <motion.button
        variants={inputVariant}
        custom={9}
        type="submit"
        disabled={status === "sending"}
        className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0b5cff] to-[#0639b3] px-5 text-xs font-bold !text-white shadow-md shadow-[#0b5cff]/25 transition hover:from-[#0948cc] hover:to-[#041b5c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5cff] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-65"
        whileHover={{ scale: status === "sending" ? 1 : 1.01 }}
        whileTap={{ scale: status === "sending" ? 1 : 0.99 }}
      >
        {status === "sending" && (
          <span
            className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
            aria-hidden="true"
          />
        )}
        {status === "success" && <CheckCircle2 size={17} aria-hidden="true" />}
        {status === "sending"
          ? "Sending..."
          : status === "success"
            ? "Sent!"
            : "Send inquiry"}
        {status === "idle" && <Send size={16} aria-hidden="true" />}
      </motion.button>

      <motion.p
        variants={inputVariant}
        custom={10}
        className="mt-3 text-xs font-normal text-[#5b6785]"
      >
        Your details are only used to reply to this inquiry.
      </motion.p>

      {/* Toast notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            role={toast.type === "error" ? "alert" : "status"}
            aria-live="polite"
            className={`fixed inset-x-4 bottom-6 z-50 mx-auto flex max-w-sm items-start justify-center gap-3 rounded-lg border px-5 py-4 text-center text-sm shadow-2xl backdrop-blur ${
              toast.type === "success"
                ? "border-cyan-400/40 bg-cyan-950/90 text-cyan-100"
                : "border-red-400/40 bg-red-950/90 text-red-100"
            }`}
          >
            {toast.type === "success" ? (
              <CheckCircle2
                size={18}
                className="mt-0.5 shrink-0 text-cyan-300"
              />
            ) : (
              <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-300" />
            )}
            <div className="flex flex-col items-center gap-1">
              <span>{toast.message}</span>
              {toast.actionHref && (
                <a
                  href={toast.actionHref}
                  className="font-semibold underline underline-offset-2 hover:text-white"
                >
                  Open email app instead
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.form>
    </div>
  );
}

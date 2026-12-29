import { Resend } from "resend";
import { calculateEstimate } from "@/lib/pricing";
import { getSupabaseServer } from "@/lib/supabaseServer";

const rateLimit = new Map();
const RATE_LIMIT_WINDOW = 60 * 1000;
const RATE_LIMIT_MAX = 3;
const MAX_BODY_BYTES = 64 * 1024;
const MAX_LENGTHS = {
  name: 100,
  email: 254,
  phone: 30,
  service: 120,
  budget: 120,
  timeline: 120,
  message: 2000,
};
const emailPattern = /^[^\s@]+@gmail\.com$/;
const namePattern = /^[A-Za-z]+(?:\s+[A-Za-z]+)*$/;

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = rateLimit.get(ip);

  if (!entry || now - entry.start > RATE_LIMIT_WINDOW) {
    rateLimit.set(ip, { start: now, count: 1 });
    return true;
  }

  if (entry.count >= RATE_LIMIT_MAX) return false;
  entry.count++;
  return true;
}

function clean(value, maxLength) {
  return String(value ?? "")
    .trim()
    .replace(/[<>]/g, "")
    .slice(0, maxLength);
}

function getMessage(body) {
  if (body.message) return body.message;

  return [
    body.objective && `Objective: ${body.objective}`,
    body.audience && `Audience: ${body.audience}`,
    body.website && `Website: ${body.website}`,
    body.company && `Company: ${body.company}`,
    body.contactPreference && `Preferred contact: ${body.contactPreference}`,
  ]
    .filter(Boolean)
    .join("\n");
}

function normalizeSubmission(body) {
  const client = body.client || body;
  return {
    name: clean(client.name, MAX_LENGTHS.name),
    email: clean(client.email, MAX_LENGTHS.email).toLowerCase(),
    phone: clean(client.phone, MAX_LENGTHS.phone),
    service: clean(
      body.service || body.projectType || body.projectName || body.businessCategory,
      MAX_LENGTHS.service,
    ),
    budget: clean(body.budget, MAX_LENGTHS.budget),
    timeline: clean(body.timeline, MAX_LENGTHS.timeline),
    message: clean(getMessage(body), MAX_LENGTHS.message),
  };
}

async function readBody(request) {
  if (request.headers.get("content-type")?.includes("application/json")) {
    return request.json();
  }

  const formData = await request.formData();
  return Object.fromEntries(formData.entries());
}

async function sendContactAlert(submission, reference) {
  if (!process.env.RESEND_API_KEY || !process.env.CONTACT_TO_EMAIL) {
    console.error("Resend contact alerts are not configured.");
    return;
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: "Portfolio <onboarding@resend.dev>",
    to: [process.env.CONTACT_TO_EMAIL],
    replyTo: submission.email,
    subject: `New portfolio inquiry ${reference}`,
    text: [
      `Reference: ${reference}`,
      `Name: ${submission.name}`,
      `Email: ${submission.email}`,
      `Phone: ${submission.phone || "Not provided"}`,
      `Service: ${submission.service || "Not specified"}`,
      `Budget: ${submission.budget || "Not specified"}`,
      `Timeline: ${submission.timeline || "Not specified"}`,
      "",
      "Message:",
      submission.message,
    ].join("\n"),
  });

  if (error) {
    console.error("Resend contact alert failed:", error);
  }
}

export async function POST(request) {
  try {
    const contentLength = Number(request.headers.get("content-length") || 0);
    if (contentLength > MAX_BODY_BYTES) {
      return Response.json({ message: "Request is too large." }, { status: 413 });
    }

    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (!checkRateLimit(ip)) {
      return Response.json(
        { message: "Too many requests. Please try again in a minute." },
        { status: 429 },
      );
    }

    const body = await readBody(request);
    if (String(body._honey || "").trim()) {
      return Response.json({ success: true }, { status: 201 });
    }

    const submission = normalizeSubmission(body);
    if (!emailPattern.test(submission.email)) {
      return Response.json(
        { message: "Enter a valid Gmail address (name@gmail.com)" },
        { status: 400 },
      );
    }

    if (submission.phone && !/^\d{10}$/.test(submission.phone)) {
      return Response.json(
        { message: "Enter a 10-digit phone number" },
        { status: 400 },
      );
    }

    if (submission.budget && !/^\d+$/.test(submission.budget)) {
      return Response.json(
        { message: "Enter numbers only" },
        { status: 400 },
      );
    }

    if (!namePattern.test(submission.name)) {
      return Response.json(
        { message: "Enter a valid name using alphabets only" },
        { status: 400 },
      );
    }

    if (!submission.message) {
      return Response.json(
        { message: "Please provide your name and project details." },
        { status: 400 },
      );
    }

    if (submission.message.length < 10) {
      return Response.json(
        { message: "Please provide a little more project detail." },
        { status: 400 },
      );
    }

    const supabase = getSupabaseServer();
    if (!supabase) {
      console.error("Supabase contact storage is not configured.");
      return Response.json(
        { message: "Contact storage is temporarily unavailable." },
        { status: 503 },
      );
    }

    const { error } = await supabase.from("contact_messages").insert(submission);

    if (error) {
      console.error("Supabase contact insert failed:", error);
      return Response.json(
        { message: "Unable to save your inquiry right now. Please try again." },
        { status: 502 },
      );
    }

    const reference = `KR-${Date.now().toString(36).toUpperCase()}`;
    const estimate = calculateEstimate(body.estimate || {});

    try {
      await sendContactAlert(submission, reference);
    } catch (error) {
      console.error("Resend contact alert failed:", error);
    }

    return Response.json(
      {
        success: true,
        reference,
        estimate: {
          min: estimate.min,
          max: estimate.max,
          currency: estimate.currency,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Contact submission failed:", error);
    return Response.json(
      { message: "Unable to submit the form right now." },
      { status: 500 },
    );
  }
}

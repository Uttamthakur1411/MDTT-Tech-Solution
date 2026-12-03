import { NextResponse } from "next/server";
import { INTERNSHIP_DOMAINS } from "@/data/siteData";

const RECIPIENT = "uttamsingh700178@gmail.com";
const RESEND_URL = "https://api.resend.com/emails";
const MAX_REQUEST_BYTES = 16_384;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

const PROJECT_TYPES = [
  "Website or web application",
  "E-commerce or marketplace",
  "Dashboard or internal tool",
  "API or integration",
  "IT support",
  "Other",
];
const BUDGET_RANGES = [
  "Below INR 50,000",
  "INR 50,000 to INR 2,00,000",
  "INR 2,00,000 to INR 5,00,000",
  "Above INR 5,00,000",
  "To be discussed",
];
const TIMELINES = [
  "Within 1 month",
  "1 to 3 months",
  "3 to 6 months",
  "Flexible",
  "Not decided",
];

type InternshipSubmission = {
  type: "internship";
  fullName: string;
  email: string;
  domain: string;
  portfolioUrl: string;
};

type ProjectSubmission = {
  type: "project";
  fullName: string;
  email: string;
  companyName: string;
  projectType: string;
  budgetRange: string;
  projectDescription: string;
  expectedTimeline: string;
};

type Submission = InternshipSubmission | ProjectSubmission;

const rateLimits = new Map<string, { count: number; resetAt: number }>();

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readString(
  input: Record<string, unknown>,
  key: string,
  maxLength: number,
  required = false,
): string | null {
  const value = input[key];
  if (value === undefined && !required) return "";
  if (typeof value !== "string") return null;

  const trimmed = value.trim();
  if (trimmed.length > maxLength || (required && trimmed.length === 0)) {
    return null;
  }
  return trimmed;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254;
}

function parseSubmission(value: unknown): Submission | null {
  if (!isRecord(value)) return null;

  const honeypot = readString(value, "website", 200);
  if (honeypot === null || honeypot !== "") return null;

  const fullName = readString(value, "fullName", 120, true);
  const email = readString(value, "email", 254, true);
  if (!fullName || !email || !isValidEmail(email)) return null;

  if (value.type === "internship") {
    const domain = readString(value, "domain", 120, true);
    const portfolioUrl = readString(value, "portfolioUrl", 500);
    if (
      !domain ||
      !INTERNSHIP_DOMAINS.includes(domain) ||
      portfolioUrl === null
    ) {
      return null;
    }

    if (portfolioUrl) {
      try {
        const url = new URL(portfolioUrl);
        if (url.protocol !== "http:" && url.protocol !== "https:") return null;
      } catch {
        return null;
      }
    }

    return { type: "internship", fullName, email, domain, portfolioUrl };
  }

  if (value.type === "project") {
    const companyName = readString(value, "companyName", 160);
    const projectType = readString(value, "projectType", 80, true);
    const budgetRange = readString(value, "budgetRange", 80);
    const projectDescription = readString(
      value,
      "projectDescription",
      3000,
      true,
    );
    const expectedTimeline = readString(value, "expectedTimeline", 80);

    if (
      companyName === null ||
      !projectType ||
      !PROJECT_TYPES.includes(projectType) ||
      budgetRange === null ||
      (budgetRange && !BUDGET_RANGES.includes(budgetRange)) ||
      !projectDescription ||
      expectedTimeline === null ||
      (expectedTimeline && !TIMELINES.includes(expectedTimeline))
    ) {
      return null;
    }

    return {
      type: "project",
      fullName,
      email,
      companyName,
      projectType,
      budgetRange,
      projectDescription,
      expectedTimeline,
    };
  }

  return null;
}

function isRateLimited(key: string): boolean {
  const now = Date.now();
  for (const [storedKey, entry] of rateLimits) {
    if (entry.resetAt <= now) rateLimits.delete(storedKey);
  }

  const entry = rateLimits.get(key);
  if (!entry || entry.resetAt <= now) {
    rateLimits.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_LIMIT_MAX) return true;
  entry.count += 1;
  return false;
}

function getEmailContent(submission: Submission): {
  subject: string;
  text: string;
} {
  if (submission.type === "internship") {
    return {
      subject: "New MDTT internship application",
      text: [
        "New internship application",
        "",
        `Name: ${submission.fullName}`,
        `Email: ${submission.email}`,
        `Track: ${submission.domain}`,
        `Portfolio: ${submission.portfolioUrl || "Not provided"}`,
      ].join("\n"),
    };
  }

  return {
    subject: "New MDTT project enquiry",
    text: [
      "New project enquiry",
      "",
      `Name: ${submission.fullName}`,
      `Email: ${submission.email}`,
      `Company: ${submission.companyName || "Not provided"}`,
      `Project type: ${submission.projectType}`,
      `Budget range: ${submission.budgetRange || "Not provided"}`,
      `Expected timeline: ${submission.expectedTimeline || "Not provided"}`,
      "",
      "Project description:",
      submission.projectDescription,
    ].join("\n"),
  };
}

export async function POST(request: Request) {
  const contentLengthHeader = request.headers.get("content-length");
  const contentLength = Number(contentLengthHeader);
  if (
    contentLengthHeader &&
    Number.isFinite(contentLength) &&
    contentLength > MAX_REQUEST_BYTES
  ) {
    return NextResponse.json(
      { error: "The submission is too large. Please shorten it and try again." },
      { status: 413 },
    );
  }

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json(
      { error: "This form submission is not supported." },
      { status: 415 },
    );
  }

  const forwardedIp = request.headers
    .get("x-forwarded-for")
    ?.split(",")[0]
    ?.trim();
  const clientIp = forwardedIp || request.headers.get("x-real-ip");
  if (clientIp && isRateLimited(clientIp)) {
    return NextResponse.json(
      { error: "Too many submissions. Please wait a few minutes and try again." },
      { status: 429 },
    );
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json(
      { error: "The submission could not be read. Please check the form and try again." },
      { status: 400 },
    );
  }

  if (new TextEncoder().encode(rawBody).byteLength > MAX_REQUEST_BYTES) {
    return NextResponse.json(
      { error: "The submission is too large. Please shorten it and try again." },
      { status: 413 },
    );
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      { error: "The submission could not be read. Please check the form and try again." },
      { status: 400 },
    );
  }

  const submission = parseSubmission(body);
  if (!submission) {
    return NextResponse.json(
      { error: "Please check the required fields and try again." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    return NextResponse.json(
      {
        error:
          "This form is temporarily unavailable because email delivery is not configured on the server. Please email Uttam Thakur directly at uttamsingh700178@gmail.com.",
      },
      { status: 503 },
    );
  }

  const { subject, text } = getEmailContent(submission);
  try {
    const response = await fetch(RESEND_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [RECIPIENT],
        reply_to: submission.email,
        subject,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error(`Resend rejected an enquiry email (HTTP ${response.status}).`);
      const error =
        response.status === 401 || response.status === 403
          ? "The email provider rejected its API key or sender configuration. Please contact Uttam Thakur directly at uttamsingh700178@gmail.com."
          : "The email service could not accept this submission. Please try again later or email Uttam Thakur directly at uttamsingh700178@gmail.com.";
      return NextResponse.json(
        { error },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error(
      "The Resend email request failed.",
      error instanceof Error ? error.message : "Unknown network error",
    );
    return NextResponse.json(
      {
        error:
          "We could not reach the email service. Please try again or email Uttam Thakur directly at uttamsingh700178@gmail.com.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ submitted: true });
}

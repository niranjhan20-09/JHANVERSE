/**
 * Contact form validation and pluggable submission adapter.
 *
 * By default (when NEXT_PUBLIC_CONTACT_ENDPOINT is unset), JHANVERSE avoids
 * fake "Message sent!" claims and instead opens a pre-filled `mailto:` draft
 * plus a one-click copy-message fallback.
 *
 * To connect a real form backend later (e.g., Formspree or Web3Forms):
 * add `NEXT_PUBLIC_CONTACT_ENDPOINT=https://...` to `.env.local` and Vercel.
 */

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ValidationErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function validateContactPayload(payload: ContactPayload): ValidationErrors {
  const errors: ValidationErrors = {};
  if (payload.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(payload.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (payload.message.trim().length < 10) {
    errors.message = "Please include a short message (at least 10 characters).";
  }
  return errors;
}

export function buildMailtoUrl(toEmail: string, payload: ContactPayload): string {
  const subject = payload.subject.trim() || `Hello from ${payload.name.trim()} via JHANVERSE`;
  const body = [
    payload.message.trim(),
    "",
    "—",
    `From: ${payload.name.trim()} (${payload.email.trim()})`,
  ].join("\n");
  return `mailto:${toEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function formatPlainTextMessage(payload: ContactPayload): string {
  const subject = payload.subject.trim() || "Message via JHANVERSE";
  return `Subject: ${subject}\nFrom: ${payload.name.trim()} <${payload.email.trim()}>\n\n${payload.message.trim()}`;
}

export type SubmitResult =
  | { status: "sent" }
  | { status: "fallback"; reason: string }
  | { status: "error"; error: string };

export async function submitContactMessage(
  payload: ContactPayload
): Promise<SubmitResult> {
  const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

  if (!endpoint) {
    return {
      status: "fallback",
      reason:
        "No backend endpoint is configured yet. Use the pre-filled email button or copy your message below.",
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return {
        status: "error",
        error: `Endpoint returned HTTP ${response.status}. You can still use the direct email option below.`,
      };
    }

    return { status: "sent" };
  } catch {
    return {
      status: "error",
      error: "Could not reach the form endpoint. Try copying your message or opening your email client.",
    };
  }
}

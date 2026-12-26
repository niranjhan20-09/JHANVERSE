"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { CONTACT_INFO, SOCIAL_LINKS } from "@/data/contact";
import {
  buildMailtoUrl,
  formatPlainTextMessage,
  submitContactMessage,
  validateContactPayload,
  type ValidationErrors,
} from "@/lib/contactAdapter";

/**
 * Contact section pairing verified profile links with a client-validated form.
 * Never fakes backend delivery — uses honest mailto:/copy fallback until
 * NEXT_PUBLIC_CONTACT_ENDPOINT is configured.
 */
export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [status, setStatus] = useState<
    | { type: "idle" }
    | { type: "submitting" }
    | { type: "sent" }
    | { type: "fallback"; reason: string; mailtoUrl: string; plainText: string }
    | { type: "error"; error: string; mailtoUrl: string; plainText: string }
  >({ type: "idle" });
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const payload = { name, email, subject, message };
    const validation = validateContactPayload(payload);
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      return;
    }

    setStatus({ type: "submitting" });
    const result = await submitContactMessage(payload);
    const mailtoUrl = buildMailtoUrl(CONTACT_INFO.email, payload);
    const plainText = formatPlainTextMessage(payload);

    if (result.status === "sent") {
      setStatus({ type: "sent" });
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } else if (result.status === "fallback") {
      setStatus({
        type: "fallback",
        reason: result.reason,
        mailtoUrl,
        plainText,
      });
    } else {
      setStatus({
        type: "error",
        error: result.error,
        mailtoUrl,
        plainText,
      });
    }
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-[var(--nav-height)] border-t border-border-subtle bg-void py-24 md:py-28"
    >
      <div className="studio-container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <Reveal>
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                05 / Contact
              </p>
              <h2
                id="contact-heading"
                className="font-display text-3xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-4xl md:text-5xl"
              >
                Let&apos;s build something meaningful.
              </h2>
              <p className="text-sm leading-relaxed text-ink-secondary">
                {CONTACT_INFO.availabilityNote}
              </p>
            </div>

            <ul className="space-y-3">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.id}>
                  {link.href ? (
                    <a
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noreferrer noopener" : undefined}
                      className="studio-panel flex items-center justify-between gap-4 rounded-xl px-4 py-3.5 transition-colors hover:border-border-accent"
                    >
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                          {link.label}
                        </p>
                        <p className="truncate text-sm font-medium text-ink-primary">
                          {link.handle}
                        </p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-accent-hover" aria-hidden="true" />
                    </a>
                  ) : (
                    <div className="studio-panel flex items-center justify-between gap-4 rounded-xl px-4 py-3.5 opacity-75">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                          {link.label}
                        </p>
                        <p className="text-xs text-status-placeholder">{link.handle}</p>
                      </div>
                      <span className="rounded-full bg-[var(--status-placeholder-bg)] px-2 py-0.5 font-mono text-[10px] text-status-placeholder">
                        Slot
                      </span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="studio-panel rounded-2xl p-6 md:p-8 space-y-5"
          >
            <div className="space-y-1">
              <h3 className="font-display text-xl font-medium text-ink-primary">
                Send a note
              </h3>
              <p className="text-xs text-ink-muted">
                Client-side validated with direct <code className="font-mono">mailto:</code> &amp;
                copy fallback — no backend required unless{" "}
                <code className="font-mono">{CONTACT_INFO.endpointEnvVar}</code> is set.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="text-xs font-medium text-ink-secondary">
                  Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-border-subtle bg-void px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-border-accent focus:outline-none"
                />
                {errors.name && (
                  <p role="alert" className="text-xs text-[var(--status-error)]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="text-xs font-medium text-ink-secondary">
                  Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-border-subtle bg-void px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-border-accent focus:outline-none"
                />
                {errors.email && (
                  <p role="alert" className="text-xs text-[var(--status-error)]">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-subject" className="text-xs font-medium text-ink-secondary">
                Subject (optional)
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Collaboration, project question, or just saying hi"
                className="w-full rounded-xl border border-border-subtle bg-void px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-border-accent focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="text-xs font-medium text-ink-secondary">
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                aria-invalid={Boolean(errors.message)}
                placeholder="Share what you're working on or what you'd like to talk about…"
                className="w-full resize-y rounded-xl border border-border-subtle bg-void px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-border-accent focus:outline-none"
              />
              {errors.message && (
                <p role="alert" className="text-xs text-[var(--status-error)]">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={status.type === "submitting"}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              {status.type === "submitting" ? "Sending…" : "Prepare message"}
            </button>

            {/* Clear honest feedback states */}
            {status.type === "sent" && (
              <div
                role="status"
                className="rounded-xl border border-[rgba(74,222,128,0.35)] bg-[rgba(74,222,128,0.1)] p-4 text-xs text-[var(--status-success)]"
              >
                Message sent through your configured endpoint. Thanks for reaching out!
              </div>
            )}

            {(status.type === "fallback" || status.type === "error") && (
              <div
                role="status"
                className={`rounded-xl border p-4 space-y-3 ${
                  status.type === "error"
                    ? "border-[rgba(248,113,113,0.4)] bg-[rgba(248,113,113,0.08)]"
                    : "border-[rgba(232,195,145,0.38)] bg-[var(--lamp-warm-soft)]"
                }`}
              >
                <p className="text-xs leading-relaxed text-ink-primary">
                  {status.type === "fallback" ? status.reason : status.error}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={status.mailtoUrl}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-white hover:bg-accent-hover"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Open in Email App
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(status.plainText)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3.5 py-2 text-xs font-medium text-ink-primary hover:bg-elevated"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--status-success)]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy Message
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

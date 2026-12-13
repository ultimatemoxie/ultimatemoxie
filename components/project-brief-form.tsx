"use client";

import { ArrowUpRight, Check, Copy, Mail, MessageCircle, Send } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

export const SERVICE_OPTIONS = [
  "48-Hour AI Launch Pack ($250)",
  "AI Video Production",
  "Website / Landing Page",
  "CRM & Automation",
  "Software / MVP",
] as const;

const TIMELINE_OPTIONS = ["48 Hours", "1–2 Weeks", "2–4 Weeks", "Flexible"] as const;
const BUDGET_OPTIONS = ["$250 (Launch Pack)", "$500 – $1,500", "$1,500 – $3,500", "$3,500+", "Not sure yet"] as const;

const WHATSAPP_NUMBER = "2347042652606";
const CONTACT_EMAIL = "ultimatemoxie290@gmail.com";

type ProjectBriefFormProps = {
  defaultService?: string;
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  id?: string;
};

type SubmitResult = {
  mode: "delivered" | "handoff";
  formattedText: string;
};

export function ProjectBriefForm({
  defaultService,
  eyebrow = "PROJECT BRIEF BUILDER",
  heading = "Tell me what you're launching or building.",
  subheading = "Takes 60 seconds. Submit your brief directly—and optionally open it straight in WhatsApp or Email for an instant reply.",
  id = "brief",
}: ProjectBriefFormProps) {
  const initialService =
    defaultService && SERVICE_OPTIONS.includes(defaultService as (typeof SERVICE_OPTIONS)[number])
      ? defaultService
      : SERVICE_OPTIONS[0];

  const [service, setService] = useState<string>(initialService);
  const [timeline, setTimeline] = useState<string>(
    initialService === "48-Hour AI Launch Pack ($250)" ? "48 Hours" : "1–2 Weeks",
  );
  const [budget, setBudget] = useState<string>(
    initialService === "48-Hour AI Launch Pack ($250)" ? "$250 (Launch Pack)" : "$500 – $1,500",
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [projectLink, setProjectLink] = useState("");
  const [summary, setSummary] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (defaultService && SERVICE_OPTIONS.includes(defaultService as (typeof SERVICE_OPTIONS)[number])) {
      setService(defaultService);
      if (defaultService === "48-Hour AI Launch Pack ($250)") {
        setTimeline("48 Hours");
        setBudget("$250 (Launch Pack)");
      }
    }
  }, [defaultService]);

  const handleSelectService = (selected: string) => {
    setService(selected);
    if (selected === "48-Hour AI Launch Pack ($250)") {
      setTimeline("48 Hours");
      setBudget("$250 (Launch Pack)");
    } else if (budget === "$250 (Launch Pack)") {
      setBudget("$500 – $1,500");
    }
  };

  const buildBriefText = () =>
    [
      `Hi Moxie, here is my project brief:`,
      `Service: ${service}`,
      `Timeline: ${timeline}`,
      `Budget: ${budget}`,
      `Name: ${name}`,
      `Email: ${email}`,
      whatsapp ? `WhatsApp/Phone: ${whatsapp}` : null,
      projectLink ? `Link/Reference: ${projectLink}` : null,
      ``,
      `Details:`,
      summary,
    ]
      .filter(Boolean)
      .join("\n");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          whatsapp,
          service,
          timeline,
          budget,
          projectLink,
          summary,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        error?: string;
        mode?: "delivered" | "handoff";
        formattedText?: string;
      };

      if (!response.ok || !payload.ok) {
        setError(payload.error ?? "Something went wrong. Please check your details and try again.");
        setSubmitting(false);
        return;
      }

      setResult({
        mode: payload.mode ?? "handoff",
        formattedText: payload.formattedText ?? buildBriefText(),
      });
    } catch {
      setResult({
        mode: "handoff",
        formattedText: buildBriefText(),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.formattedText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard may be unavailable in restricted contexts; direct links still work.
    }
  };

  const whatsappHref = result
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(result.formattedText)}`
    : "#";
  const mailtoHref = result
    ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`[Project Brief] ${service} — ${name}`)}&body=${encodeURIComponent(result.formattedText)}`
    : "#";

  return (
    <section id={id} className="brief-builder" aria-labelledby={`${id}-heading`}>
      <div className="brief-header">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h2 id={`${id}-heading`}>{heading}</h2>
        </div>
        <p>{subheading}</p>
      </div>

      {result ? (
        <div className="brief-confirmation" role="status">
          <span className="eyebrow">
            {result.mode === "delivered" ? "BRIEF RECEIVED" : "BRIEF READY TO SEND"}
          </span>
          <h3>
            {result.mode === "delivered"
              ? "Your project brief is in my inbox."
              : "Your structured brief is ready—send it in one click."}
          </h3>
          <p>
            {result.mode === "delivered"
              ? "Thanks for sharing the details. I typically reply within a few hours. Want to start chatting right now?"
              : "Choose WhatsApp or your Email app below—your full brief is already pre-filled so you don't have to retype anything."}
          </p>
          <div className="brief-handoff-actions">
            <a
              className="pill pill-ember"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={17} /> Send on WhatsApp <ArrowUpRight size={17} />
            </a>
            <a className="pill pill-light" href={mailtoHref}>
              <Mail size={17} /> Open in Email App <ArrowUpRight size={17} />
            </a>
            <button type="button" className="text-link" onClick={handleCopy}>
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "Brief copied" : "Copy brief text"}
            </button>
          </div>
          <pre className="brief-preview">{result.formattedText}</pre>
          <button
            type="button"
            className="text-link brief-reset"
            onClick={() => setResult(null)}
          >
            Edit or submit another brief
          </button>
        </div>
      ) : (
        <form className="brief-form" onSubmit={handleSubmit}>
          <div className="brief-field-group">
            <span className="brief-label">01 · WHAT DO YOU NEED?</span>
            <div className="brief-chip-row" role="group" aria-label="Service type">
              {SERVICE_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`brief-chip${service === option ? " is-active" : ""}`}
                  onClick={() => handleSelectService(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="brief-two-col">
            <div className="brief-field-group">
              <span className="brief-label">02 · TARGET TIMELINE</span>
              <div className="brief-chip-row" role="group" aria-label="Target timeline">
                {TIMELINE_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={`brief-chip${timeline === option ? " is-active" : ""}`}
                    onClick={() => setTimeline(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="brief-field-group">
              <span className="brief-label">03 · ESTIMATED BUDGET</span>
              <div className="brief-chip-row" role="group" aria-label="Estimated budget">
                {BUDGET_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={`brief-chip${budget === option ? " is-active" : ""}`}
                    onClick={() => setBudget(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="brief-inputs-grid">
            <label className="brief-input">
              <span>Your Name *</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Sarah Chen"
              />
            </label>
            <label className="brief-input">
              <span>Email Address *</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
              />
            </label>
            <label className="brief-input">
              <span>WhatsApp / Phone (Optional)</span>
              <input
                type="text"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="+1 555 019 2834"
              />
            </label>
            <label className="brief-input">
              <span>Product / Brand URL (Optional)</span>
              <input
                type="text"
                value={projectLink}
                onChange={(e) => setProjectLink(e.target.value)}
                placeholder="https://yourproduct.com"
              />
            </label>
          </div>

          <label className="brief-input brief-textarea">
            <span>What are we building or launching? *</span>
            <textarea
              rows={4}
              required
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Share your product, launch date, target audience, or workflow bottleneck..."
            />
          </label>

          {error && <p className="brief-error" role="alert">{error}</p>}

          <div className="brief-submit-row">
            <button type="submit" className="pill pill-ember" disabled={submitting}>
              <Send size={16} />
              {submitting ? "Preparing your brief..." : "Send Project Brief"}
            </button>
            <small>No spam. Direct response from Oladosu Abdulmuiz (Ultimate Moxie) within 24 hours.</small>
          </div>
        </form>
      )}
    </section>
  );
}

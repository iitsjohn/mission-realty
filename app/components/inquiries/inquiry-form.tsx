import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { submitInquiry } from "../../features/inquiries/service";

type InquiryFormProps = {
  propertySlug?: string;
  compact?: boolean;
  buttonLabel?: string;
};

export function InquiryForm({
  propertySlug,
  compact = false,
  buttonLabel = "Send inquiry",
}: InquiryFormProps) {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setSubmitting(true);
    try {
      await submitInquiry({
        name: String(formData.get("name") ?? ""),
        email: String(formData.get("email") ?? ""),
        phone: String(formData.get("phone") ?? ""),
        message: String(formData.get("message") ?? ""),
        propertySlug,
        intent: String(formData.get("intent") ?? (propertySlug ? "rent" : "")),
      });
      setSent(true);
      form.reset();
    } finally {
      setSubmitting(false);
    }
  }

  if (sent)
    return (
      <div
        className="mt-5 flex gap-3 rounded-xl bg-emerald-50 p-4 text-emerald-900"
        role="status"
      >
        <CheckCircle2 size={22} className="shrink-0" />
        <div>
          <strong className="block text-sm">Thanks for reaching out.</strong>
          <span className="mt-1 block text-xs leading-5">
            This is a preview form. Your message has not been sent.
          </span>
        </div>
      </div>
    );

  const labelClass = "flex flex-col gap-2 text-xs font-medium text-ink";

  return (
    <form
      className={`mt-5 flex flex-col gap-4 ${compact ? "" : "max-w-2xl"}`}
      onSubmit={handleSubmit}
    >
      {!compact && (
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={labelClass}>
            Your name
            <input
              className="form-input"
              name="name"
              autoComplete="name"
              placeholder="e.g. Alex Santos"
              required
            />
          </label>
          <label className={labelClass}>
            Email address
            <input
              className="form-input"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
            />
          </label>
        </div>
      )}
      {compact && (
        <label className={labelClass}>
          Your name
          <input
            className="form-input"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            required
          />
        </label>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelClass}>
          {compact ? "Email address" : "Phone (optional)"}
          <input
            className="form-input"
            name={compact ? "email" : "phone"}
            type={compact ? "email" : "tel"}
            autoComplete={compact ? "email" : "tel"}
            placeholder={compact ? "you@example.com" : "+63 9XX XXX XXXX"}
            required={compact}
          />
        </label>
        {!compact && (
          <label className={labelClass}>
            I'm looking to
            <select className="form-input" name="intent" defaultValue="rent">
              <option value="rent">Rent a home</option>
              <option value="manage">Manage my property</option>
              <option value="other">Something else</option>
            </select>
          </label>
        )}
      </div>
      <label className={labelClass}>
        How can we help?
        <textarea
          className="form-input min-h-28 resize-y py-3"
          name="message"
          rows={compact ? 3 : 5}
          placeholder={
            propertySlug
              ? "Tell us a little about what you're looking for…"
              : "Share a few details and we'll point you in the right direction…"
          }
          required
        />
      </label>
      <button
        className="button button-dark w-full"
        type="submit"
        disabled={submitting}
      >
        {submitting ? "Sending…" : buttonLabel}
        <ArrowRight size={16} />
      </button>
      <p className="-mt-1 text-xs leading-5 text-muted">
        Your details are only for this inquiry. Connect a backend to enable
        secure submission.
      </p>
    </form>
  );
}

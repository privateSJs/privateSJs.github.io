import { CircleCheck, LoaderCircle, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";

import { contactRequestSchema, sendContactRequest } from "../api/sendContactRequest.ts";

type Status = "idle" | "sending" | "sent";
type ErrorKey = "contact.invalidEmail" | "contact.error";

const INPUT_CLASSES =
  "w-full rounded-lg border border-line bg-canvas px-4 py-3 text-ink placeholder:text-faint focus:border-signal focus:ring-1 focus:ring-signal focus:outline-none";

export function ContactForm() {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorKey, setErrorKey] = useState<ErrorKey | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsed = contactRequestSchema.safeParse({ email, message, botcheck });
    if (!parsed.success) {
      setErrorKey("contact.invalidEmail");
      return;
    }

    setErrorKey(null);
    setStatus("sending");
    try {
      await sendContactRequest(parsed.data);
      setStatus("sent");
    } catch {
      setStatus("idle");
      setErrorKey("contact.error");
    }
  }

  if (status === "sent") {
    return (
      <output className="flex items-start gap-3 rounded-xl border border-ok/30 bg-ok/5 p-6 text-ink">
        <CircleCheck className="mt-0.5 size-5 shrink-0 text-ok" />
        <p>{t("contact.success")}</p>
      </output>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-xl border border-line bg-surface p-6"
    >
      <div>
        <label htmlFor="contact-email" className="mb-2 block text-sm font-medium">
          {t("contact.emailLabel")}
        </label>
        <input
          id="contact-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={t("contact.emailPlaceholder")}
          aria-invalid={errorKey === "contact.invalidEmail"}
          className={INPUT_CLASSES}
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-2 block text-sm font-medium">
          {t("contact.messageLabel")}
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder={t("contact.messagePlaceholder")}
          className={`${INPUT_CLASSES} resize-y`}
        />
      </div>

      {/* Honeypot – hidden from people, tempting for bots. */}
      <input
        type="text"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={botcheck}
        onChange={(event) => setBotcheck(event.target.value)}
        className="hidden"
      />

      {errorKey && (
        <p role="alert" className="text-sm text-human">
          {t(errorKey)}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3 font-medium text-canvas transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {status === "sending" ? (
          <LoaderCircle className="size-4 animate-spin" />
        ) : (
          <Send className="size-4" />
        )}
        {status === "sending" ? t("contact.sending") : t("contact.submit")}
      </button>
    </form>
  );
}

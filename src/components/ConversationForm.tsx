import { FormEvent, useMemo, useState } from "react";

import { trackGaEvent } from "../analytics";
import { APPS_SCRIPT_WEB_APP_URL } from "../config/appsScriptUrl";
import { useLocale } from "../context/LocaleContext";

const field =
  "mt-2 w-full rounded-ln border border-white/[0.08] bg-ln-raised px-3 py-2.5 text-[15px] text-ln-fg placeholder:text-ln-subtle outline-none transition focus:border-ln-accent/50 focus:ring-1 focus:ring-ln-accent/40";

const fieldTextarea = `${field} min-h-[120px] resize-y py-3 leading-relaxed`;

export function ConversationForm() {
  const { t, locale } = useLocale();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const painOptionsSorted = useMemo(() => {
    const pairs: { value: string; label: string }[] = [
      { value: "High shipping costs", label: t.form.painShipping },
      { value: "Unreliable delivery", label: t.form.painUnreliableDelivery },
      { value: "Complexity & paperwork", label: t.form.painPaper },
      { value: "High distributor prices", label: t.form.painDistributorPrices },
      { value: "Beer arriving over a month old", label: t.form.painBeerArrivingOverAMonthOld },
      { value: "Customer service", label: t.form.painCustomerService },
      { value: "Can't get the stock I want", label: t.form.painStock },
    ];
    const collator = locale === "fr" ? "fr" : "en";
    return [...pairs].sort((a, b) =>
      a.label.localeCompare(b.label, collator, { sensitivity: "base" })
    );
  }, [t, locale]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitError(null);

    const form = e.currentTarget;
    const fd = new FormData(form);

    const params = new URLSearchParams();
    params.set("name", String(fd.get("name") ?? "").trim());
    params.set("email", String(fd.get("email") ?? "").trim());
    params.set("role", String(fd.get("role") ?? ""));
    params.set("company", String(fd.get("company") ?? ""));
    params.set("pain", String(fd.get("pain") ?? ""));
    params.set("volume", String(fd.get("volume") ?? ""));
    params.set("message", String(fd.get("message") ?? "").trim());
    params.set("locale", locale);
    params.set("submittedAt", new Date().toISOString());

    setSubmitting(true);
    try {
      await fetch(APPS_SCRIPT_WEB_APP_URL, {
        method: "POST",
        mode: "no-cors",
        credentials: "omit",
        body: params,
      });
      setSubmitted(true);
      trackGaEvent("generate_lead", { form_id: "contact", locale });
      form.reset();
    } catch {
      setSubmitError(t.form.formSubmitError);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="conversation"
      className="mx-auto max-w-6xl scroll-mt-8 px-4 py-20 sm:px-6"
      aria-labelledby="form-heading"
    >
      <h2
        id="form-heading"
        className="text-3xl font-semibold tracking-[-0.02em] text-ln-fg sm:text-4xl"
      >
        {t.form.title}
      </h2>

      {submitted ? (
        <p
          className="mt-8 rounded-ln border border-ln-accent/25 bg-ln-accent-dim px-5 py-6 text-[15px] leading-relaxed text-ln-fg"
          role="status"
        >
          {t.form.thanks}
        </p>
      ) : (
        <form onSubmit={onSubmit} className="mt-10 max-w-xl space-y-5">
          {submitError ? (
            <p
              className="rounded-ln border border-ln-danger/40 bg-ln-danger/10 px-4 py-3 text-[14px] text-ln-fg"
              role="alert"
            >
              {submitError}
            </p>
          ) : null}
          <div>
            <label htmlFor="name" className="block text-[13px] font-medium text-ln-muted">
              {t.form.name}
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              disabled={submitting}
              autoComplete="name"
              className={field}
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-[13px] font-medium text-ln-muted">
              {t.form.email}
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              disabled={submitting}
              autoComplete="email"
              inputMode="email"
              className={field}
            />
          </div>
          <div>
            <label htmlFor="role" className="block text-[13px] font-medium text-ln-muted">
              {t.form.role}
            </label>
            <select
              id="role"
              name="role"
              required
              disabled={submitting}
              className={field}
              defaultValue=""
            >
              <option value="" disabled>
                —
              </option>
              <option value="brewery">{t.form.roleBrewery}</option>
              <option value="bar">{t.form.roleBar}</option>
              <option value="shop">{t.form.roleShop}</option>
            </select>
          </div>
          <div>
            <label htmlFor="company" className="block text-[13px] font-medium text-ln-muted">
              {t.form.company}
            </label>
            <input
              id="company"
              name="company"
              type="text"
              required
              disabled={submitting}
              autoComplete="organization"
              className={field}
            />
          </div>
          <div>
            <label htmlFor="pain" className="block text-[13px] font-medium text-ln-muted">
              {t.form.pain}
            </label>
            <select
              id="pain"
              name="pain"
              required
              disabled={submitting}
              className={field}
              defaultValue=""
            >
              <option value="" disabled>
                —
              </option>
              {painOptionsSorted.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="volume" className="block text-[13px] font-medium text-ln-muted">
              {t.form.volume}
            </label>
            <input
              id="volume"
              name="volume"
              type="number"
              min={0}
              step={0.5}
              required
              disabled={submitting}
              className={field}
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-[13px] font-medium text-ln-muted">
              {t.form.message}
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              disabled={submitting}
              placeholder={t.form.messagePlaceholder}
              className={fieldTextarea}
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            aria-busy={submitting}
            className="w-full rounded-ln bg-ln-accent py-2.5 text-[13px] font-medium text-white transition hover:bg-ln-accent-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ln-accent/45 focus-visible:ring-offset-2 focus-visible:ring-offset-ln-bg enabled:cursor-pointer disabled:opacity-60 sm:w-auto sm:px-8"
          >
            {submitting ? t.form.formSending : t.form.submit}
          </button>
        </form>
      )}
    </section>
  );
}

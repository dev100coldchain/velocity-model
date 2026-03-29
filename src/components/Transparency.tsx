import { useLocale } from "../context/LocaleContext";

export function Transparency() {
  const { t } = useLocale();

  return (
    <section
      className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-10"
      aria-labelledby="transparency-heading"
    >
      <h2
        id="transparency-heading"
        className="max-w-3xl text-3xl font-semibold tracking-[-0.02em] text-ln-fg sm:text-4xl"
      >
        {t.transparency.title}
      </h2>
      <p className="mt-6 max-w-3xl text-[17px] leading-7 text-ln-muted">
        {t.transparency.lead}
      </p>
      <p className="mt-8 text-xl font-medium tracking-tight text-ln-accent-bright sm:text-2xl">
        {t.transparency.killed}
      </p>
      <p className="mt-6 max-w-3xl text-[17px] leading-7 text-ln-fg/90">
        {t.transparency.body}
      </p>
    </section>
  );
}

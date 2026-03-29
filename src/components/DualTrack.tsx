import { useLocale } from "../context/LocaleContext";

export function DualTrack() {
  const { t } = useLocale();

  const scrollToForm = () => {
    document.getElementById("conversation")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section
      className="border-y border-white/[0.06] bg-white/[0.02]"
      aria-labelledby="dual-heading"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2
          id="dual-heading"
          className="text-3xl font-semibold tracking-[-0.02em] text-ln-fg sm:text-4xl"
        >
          {t.dual.title}
        </h2>
        <div className="mt-12 grid gap-4 lg:grid-cols-2 lg:gap-5">
          <article className="rounded-ln border border-white/[0.06] bg-ln-panel p-8 shadow-ln">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ln-muted">
              {t.dual.suppliers}
            </h3>
            <ul className="mt-6 space-y-4 text-[15px] leading-relaxed text-ln-fg/90">
              <li className="flex gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ln-accent" />
                {t.dual.supplier1}
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ln-accent" />
                {t.dual.supplier2}
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ln-accent" />
                {t.dual.supplier3}
              </li>
            </ul>
            <button
              type="button"
              onClick={scrollToForm}
              className="mt-8 w-full rounded-ln border border-white/[0.1] bg-ln-raised py-2.5 text-[13px] font-medium text-ln-fg transition hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ln-accent/45 focus-visible:ring-offset-2 focus-visible:ring-offset-ln-bg sm:w-auto sm:px-6"
            >
              {t.dual.ctaSupplier}
            </button>
          </article>
          <article className="rounded-ln border border-ln-accent/20 bg-ln-accent-dim p-8 shadow-ln">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ln-accent-bright">
              {t.dual.buyers}
            </h3>
            <ul className="mt-6 space-y-4 text-[15px] leading-relaxed text-ln-fg/90">
              <li className="flex gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ln-accent-bright" />
                {t.dual.buyer1}
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ln-accent-bright" />
                {t.dual.buyer2}
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ln-accent-bright" />
                {t.dual.buyer3}
              </li>
            </ul>
            <button
              type="button"
              onClick={scrollToForm}
              className="mt-8 w-full rounded-ln bg-ln-accent py-2.5 text-[13px] font-medium text-white transition hover:bg-ln-accent-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ln-accent/45 focus-visible:ring-offset-2 focus-visible:ring-offset-ln-bg sm:w-auto sm:px-6"
            >
              {t.dual.ctaBuyer}
            </button>
          </article>
        </div>

        <div className="mt-16 grid gap-3 md:grid-cols-2 md:gap-4">
          <div className="rounded-ln border border-white/[0.06] bg-ln-panel p-6 shadow-ln">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ln-subtle">
              {t.hero.storageTitle}
            </p>
            <ul className="mt-4 space-y-0 text-[15px] text-ln-fg/90">
              <li className="flex justify-between border-b border-white/[0.06] py-2.5 first:pt-0">
                <span>{t.hero.storageDays}</span>
                <span className="text-ln-danger" aria-hidden>
                  ×
                </span>
              </li>
              <li className="flex justify-between border-b border-white/[0.06] py-2.5">
                <span>{t.hero.storageCost}</span>
                <span className="text-ln-danger" aria-hidden>
                  ×
                </span>
              </li>
              <li className="flex justify-between py-2.5 last:pb-0">
                <span>{t.hero.storageBeer}</span>
                <span className="text-ln-danger" aria-hidden>
                  ×
                </span>
              </li>
            </ul>
          </div>
          <div className="rounded-ln border border-ln-accent/25 bg-ln-raised p-6 shadow-ln-lg">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ln-accent-bright">
              {t.hero.velocityTitle}
            </p>
            <ul className="mt-4 space-y-0 text-[15px] text-ln-fg">
              <li className="flex justify-between border-b border-white/[0.06] py-2.5 first:pt-0">
                <span>{t.hero.velocityHours}</span>
                <span className="text-ln-success" aria-hidden>
                  ✓
                </span>
              </li>
              <li className="flex justify-between border-b border-white/[0.06] py-2.5">
                <span>
                  <span className="line-through text-ln-muted">
                    {t.hero.velocityCheaperLead.trimEnd()}
                  </span>{" "}
                  <span className="font-semibold text-ln-accent-bright">
                    {t.hero.velocityCheaperEmphasis}
                  </span>
                </span>
                <span className="text-ln-success" aria-hidden>
                  ✓
                </span>
              </li>
              <li className="flex justify-between py-2.5 last:pb-0">
                <span>{t.hero.velocityFresh}</span>
                <span className="text-ln-success" aria-hidden>
                  ✓
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useLocale } from "../context/LocaleContext";

export function Wave() {
  const { t } = useLocale();
  const w = t.wave;

  return (
    <section
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6"
      aria-labelledby="wave-heading"
    >
      <div className="border-b border-white/[0.08] pb-8">
        <h2
          id="wave-heading"
          className="text-3xl font-semibold tracking-[-0.02em] text-ln-fg sm:text-4xl"
        >
          {w.title}
        </h2>
        <p className="mt-5 max-w-3xl text-sm font-bold uppercase tracking-[0.28em] text-ln-accent-bright drop-shadow-[0_0_18px_rgba(110,124,232,0.45)] sm:text-[15px] sm:tracking-[0.3em]">
          {w.subtitle}
        </p>
      </div>
      <ul className="mt-12 space-y-3">
        {w.items.map((item) => (
          <li
            key={item.label}
            className="rounded-ln border border-white/[0.06] bg-ln-panel p-6 shadow-ln"
          >
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-ln-fg">
              {item.label}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ln-muted">
              {item.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

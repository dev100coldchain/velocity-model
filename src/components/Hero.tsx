import { useLocale } from "../context/LocaleContext";
import { Calculator } from "./Calculator";
import { LanguageToggle } from "./LanguageToggle";

export function Hero() {
  const { t } = useLocale();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="relative overflow-hidden border-b border-white/[0.06] bg-ln-bg bg-ln-glow">
      <div
        className="pointer-events-none absolute inset-0 bg-ln-glow-side opacity-70"
        aria-hidden
      />
      <nav className="relative z-10 mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <p className="min-w-0 max-w-full text-[12px] font-medium leading-snug tracking-tight text-ln-fg sm:text-[14px]">
          {t.nav.bridge}
        </p>
        <LanguageToggle />
      </nav>

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-12 pt-4 sm:px-6 sm:pb-14 sm:pt-8">
        <h1 className="max-w-4xl text-4xl font-semibold tracking-[-0.03em] text-ln-fg sm:text-5xl md:text-[3.25rem] md:leading-[1.08]">
          <span className="block">{t.hero.headlineLine1}</span>
          <span className="mt-1 block sm:mt-1.5">{t.hero.headlineLine2}</span>
        </h1>
        <p className="mt-6 max-w-2xl text-[17px] leading-7 text-ln-muted sm:text-lg">
          {t.hero.sub}
        </p>

        <div className="-mx-4 mt-8 sm:-mx-6">
          <Calculator />
        </div>

        <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:gap-3">
          <button
            type="button"
            onClick={() => scrollTo("conversation")}
            className="rounded-ln bg-ln-accent px-5 py-2.5 text-center text-[13px] font-medium text-white shadow-ln transition hover:bg-ln-accent-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ln-accent/45 focus-visible:ring-offset-2 focus-visible:ring-offset-ln-bg"
          >
            {t.hero.ctaExport}
          </button>
          <button
            type="button"
            onClick={() => scrollTo("conversation")}
            className="rounded-ln border border-white/[0.1] bg-ln-panel/80 px-5 py-2.5 text-center text-[13px] font-medium text-ln-fg transition hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ln-accent/45 focus-visible:ring-offset-2 focus-visible:ring-offset-ln-bg"
          >
            {t.hero.ctaImport}
          </button>
        </div>
      </div>
    </header>
  );
}

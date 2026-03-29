import { useLocale } from "../context/LocaleContext";

export function LanguageToggle() {
  const { locale, setLocale } = useLocale();

  return (
    <div
      className="inline-flex rounded-ln border border-white/[0.08] bg-ln-raised p-0.5 text-[11px] font-semibold uppercase tracking-wide"
      role="group"
      aria-label="Language"
    >
      <button
        type="button"
        onClick={() => setLocale("en")}
        className={`rounded-[5px] px-2.5 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ln-accent/45 focus-visible:ring-offset-2 focus-visible:ring-offset-ln-bg ${
          locale === "en"
            ? "bg-white/[0.1] text-ln-fg shadow-ln"
            : "text-ln-muted hover:text-ln-fg"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale("fr")}
        className={`rounded-[5px] px-2.5 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ln-accent/45 focus-visible:ring-offset-2 focus-visible:ring-offset-ln-bg ${
          locale === "fr"
            ? "bg-white/[0.1] text-ln-fg shadow-ln"
            : "text-ln-muted hover:text-ln-fg"
        }`}
      >
        FR
      </button>
    </div>
  );
}

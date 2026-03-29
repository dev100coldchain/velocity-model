import { useState } from "react";
import { useLocale } from "../context/LocaleContext";

/** Minimum UK brewery EXW order value (€); at this level traditional shipping is taken as €0. */
const EXW_MIN = 1500;
const EXW_MAX = 4000;
const EXW_STEP = 50;
const EXW_DEFAULT = 2500;

function clampExw(n: number): number {
  const clamped = Math.min(EXW_MAX, Math.max(EXW_MIN, n));
  return Math.round(clamped / EXW_STEP) * EXW_STEP;
}

/** Zone 1: Île-de-France; Zone 2: La Province; Zone 3: International / Paris Hub */
const ZONE_FEE = {
  1: 449,
  2: 499,
  3: 399,
} as const;

type ZoneKey = keyof typeof ZONE_FEE;

/** Distributor markup on brewery EXW (50% → landed = 150% × EXW). */
const TRAD_MARKUP_OPTIONS = [50, 60, 70] as const;
type TradMarkup = (typeof TRAD_MARKUP_OPTIONS)[number];
const TRAD_MARKUP_DEFAULT = 60 satisfies TradMarkup;

const CALC_SELECT_CLASS =
  "mt-3 w-full rounded-ln border border-ln-accent/25 bg-ln-bg/50 px-3 py-2.5 text-[15px] text-ln-fg shadow-inner outline-none transition-colors hover:border-ln-accent/35 focus:border-ln-accent/50 focus:ring-2 focus:ring-ln-accent/30";

function formatEuro(n: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(n);
}

export function Calculator() {
  const { t, locale } = useLocale();
  const [exw, setExw] = useState(EXW_DEFAULT);
  /** Raw digits while editing the amount field (avoids clamping mid-typing). */
  const [exwDraft, setExwDraft] = useState<string | null>(null);
  const [zone, setZone] = useState<ZoneKey>(1);
  const [tradMarkup, setTradMarkup] = useState<TradMarkup>(TRAD_MARKUP_DEFAULT);

  const szd = ZONE_FEE[zone];
  /** Landed traditional = brewery price × (100% + markup). */
  const tradMultiplier = (100 + tradMarkup) / 100;

  /** Traditional: full distributor landed (for savings only). */
  const landedTrad = exw * tradMultiplier;
  /** Distributor margin only: markup % × brewery export price (display). */
  const tradMarginOnly = exw * (tradMarkup / 100);
  /** Zero Drag full landed: EXW + fixed pallet fee (zone). */
  const landedZdFull = exw + szd;
  /** Savings = traditional landed − Zero Drag full landed. */
  const totalSavings = landedTrad - landedZdFull;

  const landedTradTitle = t.calculator.landedTrad.replace(
    "{markup}",
    String(tradMarkup)
  );

  return (
    <section
      className="border-y border-white/[0.06] bg-white/[0.02]"
      aria-labelledby="calc-heading"
    >
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <h2
          id="calc-heading"
          className="text-3xl font-semibold tracking-[-0.02em] text-ln-fg sm:text-4xl"
        >
          {t.calculator.title}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] text-ln-muted">{t.calculator.hint}</p>
        <p className="mt-2 max-w-3xl text-[13px] text-ln-subtle">{t.calculator.minOrderNote}</p>

        <div className="mt-10 space-y-8 rounded-ln border border-white/[0.06] bg-ln-panel p-8 shadow-ln-lg">
          <div className="rounded-ln border border-white/[0.06] bg-ln-bg p-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-ln-subtle">
              {t.calculator.totalSavings}
            </p>
            <p
              className={`mt-2 font-mono text-3xl tabular-nums tracking-tight sm:text-4xl ${
                totalSavings >= 0 ? "text-ln-success" : "text-ln-danger"
              }`}
            >
              {formatEuro(totalSavings)}
            </p>
            <p className="mt-4 max-w-2xl text-[13px] leading-relaxed text-ln-muted">
              {t.calculator.formulaNote}
            </p>
          </div>

          <div className="rounded-ln border border-white/[0.06] bg-ln-bg p-5">
            <label
              htmlFor="exw-value"
              id="exw-label"
              className="block text-[13px] font-medium text-ln-fg"
            >
              {t.calculator.exwLabel}
            </label>
            <div className="mt-2 font-mono text-3xl tabular-nums tracking-tight text-ln-accent-bright sm:text-4xl">
              <input
                id="exw-value"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                value={exwDraft !== null ? exwDraft : formatEuro(exw)}
                onFocus={() => {
                  if (exwDraft === null) setExwDraft(String(exw));
                }}
                onChange={(e) => {
                  const v = e.target.value.replace(/\D/g, "");
                  setExwDraft(v);
                }}
                onBlur={() => {
                  if (exwDraft === null) return;
                  const s = exwDraft.trim();
                  if (s === "") {
                    setExwDraft(null);
                    return;
                  }
                  const n = parseInt(s, 10);
                  if (Number.isFinite(n)) setExw(clampExw(n));
                  setExwDraft(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") (e.target as HTMLInputElement).blur();
                }}
                className="w-full min-w-0 border-b border-transparent bg-transparent text-ln-accent-bright outline-none transition-colors focus-visible:border-ln-accent/60"
              />
            </div>
            <input
              id="exw-slider"
              type="range"
              min={EXW_MIN}
              max={EXW_MAX}
              step={EXW_STEP}
              value={exw}
              aria-labelledby="exw-label"
              aria-valuemin={EXW_MIN}
              aria-valuemax={EXW_MAX}
              aria-valuenow={exw}
              aria-valuetext={formatEuro(exw)}
              onChange={(e) => {
                const n = Number(e.target.value);
                setExw(n);
                setExwDraft(null);
              }}
              className="mt-4 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/[0.08] accent-ln-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ln-accent/40"
            />
          </div>

          <p className="text-[12px] text-ln-muted">{t.calculator.shippingNote}</p>

          <div className="grid gap-4 border-t border-white/[0.06] pt-8 sm:grid-cols-2 sm:items-stretch">
            <div className="flex h-full min-h-0 flex-col rounded-ln border border-white/[0.06] bg-ln-raised/80 p-5">
              <label
                htmlFor="trad-markup"
                className="block text-[11px] font-medium uppercase tracking-[0.08em] text-ln-subtle"
              >
                {t.calculator.tradLabel}
              </label>
              <select
                id="trad-markup"
                value={tradMarkup}
                onChange={(e) =>
                  setTradMarkup(Number(e.target.value) as TradMarkup)
                }
                className={CALC_SELECT_CLASS}
              >
                {TRAD_MARKUP_OPTIONS.map((m) => (
                  <option key={m} value={m}>
                    {locale === "fr" ? `${m} %` : `${m}%`}
                  </option>
                ))}
              </select>
              <div className="mt-auto pt-5">
                <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-ln-subtle">
                  {landedTradTitle}
                </p>
                <p className="mt-2 font-mono text-2xl tabular-nums text-ln-fg">
                  {formatEuro(tradMarginOnly)}
                </p>
              </div>
            </div>
            <div className="flex h-full min-h-0 flex-col rounded-ln border border-ln-accent/20 bg-ln-accent-dim p-5">
              <label
                htmlFor="zone"
                className="block text-[11px] font-medium uppercase tracking-[0.08em] text-ln-accent-bright"
              >
                {t.calculator.zoneLabel}
              </label>
              <select
                id="zone"
                value={zone}
                onChange={(e) => setZone(Number(e.target.value) as ZoneKey)}
                className={CALC_SELECT_CLASS}
              >
                <option value={1}>{t.calculator.zone1}</option>
                <option value={2}>{t.calculator.zone2}</option>
                <option value={3}>{t.calculator.zone3}</option>
              </select>
              <div className="mt-auto pt-5">
                <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-ln-accent-bright">
                  {t.calculator.landedZd}
                </p>
                <p className="mt-2 font-mono text-2xl tabular-nums text-ln-fg">
                  {formatEuro(szd)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

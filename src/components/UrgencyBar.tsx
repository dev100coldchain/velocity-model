import { useEffect, useMemo, useState } from "react";
import { useLocale } from "../context/LocaleContext";

/**
 * Demo-only committed share of current wave capacity (no fixed pallet count shown).
 * Replace with API value for the active shipment / wave.
 */
const COMMITTED_SHARE = 0.69;

export function UrgencyBar() {
  const { t, locale } = useLocale();
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setPulse((n) => n + 1), 5000);
    return () => window.clearInterval(id);
  }, []);

  const availablePct = useMemo(
    () => Math.round((1 - COMMITTED_SHARE) * 100),
    []
  );

  const pctLabel = useMemo(() => {
    return new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-GB", {
      maximumFractionDigits: 0,
    }).format(availablePct);
  }, [availablePct, locale]);

  const meterLabel = t.urgency.pctAvailable.replace("{pct}", pctLabel);

  return (
    <div className="border-b border-white/[0.06] bg-ln-panel/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6">
        <div className="flex items-center gap-2 text-[13px] font-medium text-ln-fg">
          <span className="relative flex h-2 w-2" aria-hidden>
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ln-accent opacity-40" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-ln-accent" />
          </span>
          <span className="text-ln-muted">{t.urgency.live}</span>
          <span className="text-ln-subtle">·</span>
          <span className="text-ln-muted">{t.urgency.label}</span>
        </div>
        <div className="flex min-w-[220px] flex-1 flex-col gap-1.5 sm:max-w-lg sm:flex-initial">
          <p
            className="text-right text-[12px] font-medium tabular-nums text-ln-fg sm:text-left"
            key={pulse}
          >
            {meterLabel}
          </p>
          <div
            className="flex items-center gap-3"
            role="progressbar"
            aria-valuenow={availablePct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={t.urgency.meterAria}
          >
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
              <div
                className="h-full rounded-full bg-ln-accent transition-[width] duration-700 ease-out"
                style={{ width: `${availablePct}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

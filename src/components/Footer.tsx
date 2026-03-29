import { useLocale } from "../context/LocaleContext";

function IconCold(props: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden className={props.className}>
      <path
        d="M10 2v2M10 16v2M4.22 4.22l1.42 1.42M14.36 14.36l1.42 1.42M2 10h2M16 10h2M4.22 15.78l1.42-1.42M14.36 5.64l1.42-1.42"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconDoc(props: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden className={props.className}>
      <path
        d="M5 4h6l3 3v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path d="M11 4v3h3" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
    </svg>
  );
}

function IconWarehouse(props: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden className={props.className}>
      <path
        d="M3 17V9l7-5 7 5v8M7 17v-4h6v4"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Footer() {
  const { t } = useLocale();

  const items = [
    { Icon: IconCold, label: t.footer.cold },
    { Icon: IconDoc, label: t.footer.customs },
    { Icon: IconWarehouse, label: t.footer.bond },
  ];

  return (
    <footer className="border-t border-white/[0.06] bg-ln-bg">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between">
        <ul className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-10">
          {items.map(({ Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-3 text-[13px] text-ln-muted"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-ln border border-white/[0.06] bg-ln-panel text-ln-accent-bright">
                <Icon className="h-4 w-4" />
              </span>
              {label}
            </li>
          ))}
        </ul>
        <p className="text-right text-[15px] font-medium tracking-tight text-ln-fg/90 md:max-w-xs">
          {t.footer.tagline}
        </p>
      </div>
    </footer>
  );
}

// A hand-built mock of Velt's default comment dialog. Every colour, radius and font
// in it is read from the real --velt-* token names, so a generated theme drives it.
export function vars(t) {
  const s = {};
  if (!t) return s;
  Object.entries(t.light).forEach(([k, v]) => (s[`--velt-light-mode-${k}`] = v));
  Object.entries(t.dark).forEach(([k, v]) => (s[`--velt-dark-mode-${k}`] = v));
  Object.entries(t.shared).forEach(([k, v]) => (s[`--velt-${k}`] = v));
  return s;
}

const Av = ({ c, n }) => (
  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-[11px] font-semibold text-white" style={{ background: c }}>{n}</span>
);

export default function Dialog({ dark = false, compact = false, who = "Priya", what = "Can we tighten this headline before it ships?" }) {
  return (
    <div className={`vd ${dark ? "dark" : ""} w-full p-4 shadow-[0_24px_60px_-28px_rgba(0,0,0,.45)]`}>
      <div className="flex items-center justify-between pb-3 text-[12px]">
        <span className="sub flex items-center gap-1.5">
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor" aria-hidden><circle cx="8" cy="8" r="3" /></svg>
          Open · 2 replies
        </span>
        <span className="accl px-2 py-0.5 text-[11px] font-semibold" style={{ borderRadius: "var(--velt-border-radius-md)" }}>Resolve</span>
      </div>
      <div className="flex gap-2.5">
        <Av c="#c08532" n={who[0]} />
        <div className="min-w-0">
          <p className="text-[13px] font-semibold">{who} <span className="sub font-normal">· 2m</span></p>
          <p className="mt-0.5 text-[13.5px] leading-snug">{what}</p>
        </div>
      </div>
      {!compact && (
        <div className="mt-3 flex gap-2.5 border-t line pt-3">
          <Av c="#34785c" n="A" />
          <div className="min-w-0">
            <p className="text-[13px] font-semibold">Arjun <span className="sub font-normal">· now</span></p>
            <p className="mt-0.5 text-[13.5px] leading-snug"><span className="acct font-semibold">@{who}</span> done, take a look.</p>
          </div>
        </div>
      )}
      <div className="soft mt-3 flex items-center gap-2 p-1.5 pl-3">
        <span className="sub flex-1 truncate text-[13px]">Reply or @mention…</span>
        <span className="acc grid h-7 w-7 place-items-center" aria-hidden>
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M8 13V3M4 7l4-4 4 4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
      </div>
    </div>
  );
}

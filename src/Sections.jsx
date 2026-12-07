import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal, Arrow, easeOut } from "./motion.jsx";
import Dialog, { vars } from "./Dialog.jsx";
import { THEMES, FAILED, LOGOS, STEPS } from "./data.js";

const REPO = "https://github.com/dhruvpaleja/velt-theme-from-url";
const JOB = "https://www.ycombinator.com/companies/velt/jobs/B263s2e-software-engineer-frontend";

// Velt's shipped defaults, straight from the CSS variables reference
const DEFAULT = {
  light: { accent: "#625DF5", "accent-hover": "#534FCF", "accent-light": "#F2F2FE", "accent-text": "#625DF5", "accent-foreground": "#FFFFFF",
    "background-0": "#FFFFFF", "background-2": "#F5F5F5", "border-4": "#EBEBEB", "border-6": "#E0E0E0", "text-0": "#0A0A0A", "text-8": "#858585" },
  dark: { accent: "#625DF5", "accent-text": "#9491F8", "accent-foreground": "#FFFFFF", "accent-light": "#F2F2FE",
    "background-0": "#0F0F0F", "background-2": "#1F1F1F", "border-4": "#292929", "border-6": "#333333", "text-0": "#FFFFFF", "text-8": "#999999" },
  shared: { "border-radius-md": "8px", "border-radius-lg": "12px", "default-font-family": "sans-serif" },
};

export function Strip() {
  return (
    <div className="fixed inset-x-0 top-0 z-50 bg-coal px-4 py-2 text-center text-[12px] text-paper/80">
      <span className="sm:hidden">Job sample by Dhruv Paleja · not Velt's site</span>
      <span className="hidden sm:inline">A job sample by Dhruv Paleja for Velt's Frontend Engineer role. Not Velt's site, not affiliated. The comment box here is a hand-built mock, not the Velt SDK.</span>
    </div>
  );
}

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-8 z-40 border-b border-line/70 bg-paper/80 backdrop-blur">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-3 sm:px-8">
        <a href="#top" className="flex items-center gap-2 text-[15px] font-bold tracking-tight text-coal">
          <img src="./img/velt-logo.svg" alt="Velt" className="h-8 w-auto -my-1" />
          <span className="text-stone">/</span><span>theme from URL</span>
        </a>
        <nav className="flex items-center gap-5 text-[14px] font-semibold text-ink/70">
          <a href="#try" className="hidden hover:text-coal sm:inline">Try it</a>
          <a href="#how" className="hidden hover:text-coal sm:inline">How</a>
          <a href="#next" className="hidden hover:text-coal sm:inline">At Velt</a>
          <a href="#about" className="rounded-[8px] bg-coal px-3 py-1.5 text-paper">About me</a>
        </nav>
      </div>
    </header>
  );
}

function Swatches({ t, size = "h-5 w-5" }) {
  const keys = ["accent", "accent-hover", "accent-light", "background-0", "text-0"];
  return (
    <div className="flex">
      {keys.map((k) => <i key={k} title={`${k} ${t.light[k]}`} className={`${size} -ml-1 first:ml-0 rounded-[4px] ring-2 ring-paper`} style={{ background: t.light[k] }} />)}
      <i title={`dark background ${t.dark["background-0"]}`} className={`${size} -ml-1 rounded-[4px] ring-2 ring-paper`} style={{ background: t.dark["background-0"] }} />
    </div>
  );
}

export function Marquee() {
  const row = [...THEMES, ...THEMES];
  return (
    <section aria-label="Sites read for this test" className="overflow-hidden border-y border-line bg-paper2 py-6">
      <div className="marq flex w-max gap-5">
        {row.map((t, k) => (
          <figure key={k} className="w-[280px] shrink-0 sm:w-[340px]">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[10px] border border-line bg-white">
              <img src={`./img/shot-${t.shot}.jpg`} alt={`${t.name} homepage`} loading="lazy" className="h-full w-full object-cover object-top" />
              <span className="pin absolute grid h-6 w-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[50%_50%_50%_3px] text-[10px] font-bold ring-2 ring-white"
                style={{ ...vars(t), left: `${t.pin[0]}%`, top: `${t.pin[1]}%` }}>1</span>
            </div>
            <figcaption className="mt-2.5 flex items-center justify-between text-[13px]">
              <span className="font-semibold text-coal">{t.name}</span><Swatches t={t} size="h-4 w-4" />
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function Gap() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-12 md:grid-cols-[1fr_1.1fr] [&>*]:min-w-0">
        <Reveal>
          <p className="mono text-[13px] text-flame">The gap</p>
          <h2 className="kin mt-3 text-[clamp(2.2rem,5.4vw,4.4rem)] text-coal">Two doors into theming. <span className="it text-stone">Both need a designer.</span></h2>
        </Reveal>
        <Reveal delay={0.1} className="space-y-6 text-[17px] leading-relaxed text-ink/80">
          <p>Today a team that wants Velt to match their product has two ways in. The <b className="text-coal">Theme Playground</b>, where someone picks colours by hand and copies the variables out. Or the <b className="text-coal">velt-customize plugin</b>, which reads a Figma design and builds it.</p>
          <blockquote className="border-l-2 border-flame pl-5 text-coal">
            <p className="text-[19px] font-semibold leading-snug">“No Figma design? Follow the UI Customization guide manually; the plugin currently requires Figma.”</p>
            <footer className="mono mt-2 text-[12px] text-stone">velt.dev/docs, UI Customization Plugin page</footer>
          </blockquote>
          <p>But the thing every customer already has is their app. Its buttons, fonts and backgrounds are sitting right there in the browser. A third door, <b className="text-coal">read the live app</b>, needs no designer and no Figma seat, and it is the first thing a new customer could see after <span className="mono text-[15px]">npm install</span>.</p>
        </Reveal>
      </div>
    </section>
  );
}

export function Try() {
  const [i, setI] = useState(2);
  const [mode, setMode] = useState("after");
  const [copied, setCopied] = useState(false);
  const t = THEMES[i];
  const shown = mode === "after" ? t : DEFAULT;
  const copy = () => { navigator.clipboard?.writeText(t.css); setCopied(true); setTimeout(() => setCopied(false), 1600); };
  return (
    <section id="try" className="bg-coal py-24 text-paper sm:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <p className="mono text-[13px] text-flame">Try it</p>
          <h2 className="kin mt-3 max-w-4xl text-[clamp(2.2rem,5.4vw,4.4rem)]">Seven sites. One script. <span className="it text-paper/60">No Figma anywhere.</span></h2>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-paper/70">Six of these are companies on Velt's own logo wall, plus velt.dev itself. Pick one, flip between Velt's default purple and the theme the script wrote, and copy the CSS.</p>
        </Reveal>

        <div className="mt-10 flex flex-wrap gap-2">
          {THEMES.map((x, k) => (
            <button key={x.shot} onClick={() => setI(k)} aria-pressed={k === i}
              className={`flex items-center gap-2 rounded-[8px] border px-3 py-1.5 text-[13px] font-semibold transition ${k === i ? "border-paper bg-paper text-coal" : "border-white/15 text-paper/80 hover:border-white/40"}`}>
              <i className="h-3 w-3 rounded-[3px]" style={{ background: x.light.accent }} />{x.name}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_1fr] [&>*]:min-w-0">
          <div className="rounded-[16px] border border-white/10 bg-[#161614] p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex rounded-[10px] bg-white/5 p-1 text-[13px] font-semibold" role="group" aria-label="Before or after">
                {[["before", "Velt default"], ["after", `${t.name} theme`]].map(([k, l]) => (
                  <button key={k} onClick={() => setMode(k)} aria-pressed={mode === k}
                    className={`rounded-[7px] px-3 py-1.5 transition ${mode === k ? "bg-paper text-coal" : "text-paper/60 hover:text-paper"}`}>{l}</button>
                ))}
              </div>
              <a href={t.url} target="_blank" rel="noreferrer" className="mono text-[12px] text-paper/50 hover:text-paper">{t.host} ↗</a>
            </div>
            <div style={vars(shown)} className="mt-5 grid gap-4 sm:grid-cols-2 [&>*]:min-w-0">
              <div>
                <p className="mono mb-2 text-[11px] uppercase tracking-wider text-paper/40">light</p>
                <motion.div key={mode + t.shot + "l"} initial={{ opacity: 0.4, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: easeOut }}><Dialog who={t.who} what={t.what} /></motion.div>
              </div>
              <div>
                <p className="mono mb-2 text-[11px] uppercase tracking-wider text-paper/40">dark</p>
                <motion.div key={mode + t.shot + "d"} initial={{ opacity: 0.4, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.06, ease: easeOut }}><Dialog dark who={t.who} what={t.what} /></motion.div>
              </div>
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-white/10 pt-5 text-[13px] sm:grid-cols-3">
              <div><dt className="text-paper/45">Accent came from</dt><dd className="mt-0.5 truncate font-semibold">{t.evidence.accent_from.replace(/\s+/g, " ")}</dd></div>
              <div><dt className="text-paper/45">Font</dt><dd className="mt-0.5 truncate font-semibold">{t.evidence.font}</dd></div>
              <div><dt className="text-paper/45">Read in</dt><dd className="mt-0.5 font-semibold">{t.seconds} seconds</dd></div>
              <div><dt className="text-paper/45">Button text contrast</dt><dd className="mt-0.5 font-semibold">{t.evidence.contrast_fg_on_accent} : 1</dd></div>
              <div><dt className="text-paper/45">Body text contrast</dt><dd className="mt-0.5 font-semibold">{t.evidence.contrast_text_on_bg} : 1</dd></div>
              <div><dt className="text-paper/45">Corner radius</dt><dd className="mt-0.5 font-semibold">{t.shared["border-radius-md"]}</dd></div>
            </dl>
          </div>

          <div className="flex min-h-[420px] flex-col rounded-[16px] border border-white/10 bg-[#0f0f0e]">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <span className="mono text-[12px] text-paper/50">velt-theme.{t.shot}.css</span>
              <button onClick={copy} className="rounded-[7px] bg-flame px-3 py-1 text-[12px] font-semibold text-white">{copied ? "Copied" : "Copy CSS"}</button>
            </div>
            <AnimatePresence mode="wait">
              <motion.pre key={t.shot} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
                className="mono max-h-[560px] flex-1 overflow-auto whitespace-pre p-4 text-[11px] leading-[1.7] text-paper/80 sm:text-[12px]" data-lenis-prevent>
                {t.css.split("\n").map((l, k) => {
                  const m = l.match(/^(\s*)(--[\w-]+)(: )(.+);$/);
                  if (!m) return <span key={k} className="text-paper/45">{l + "\n"}</span>;
                  const hex = /^#/.test(m[4]);
                  return <span key={k}>{m[1]}<span className="text-[#f7a072]">{m[2]}</span>{m[3]}{hex && <i className="mr-1.5 inline-block h-2.5 w-2.5 translate-y-[1px] rounded-[2px] ring-1 ring-white/20" style={{ background: m[4] }} />}{m[4]};{"\n"}</span>;
                })}
              </motion.pre>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

const CODE = `btns = [b for b in raw['buttons'] if vivid(b['bg'])]
btns.sort(key=lambda b: -b['area'])        # biggest colourful CTA wins
acc = btns[0]['bg']

fg = WHITE if contrast(acc, WHITE) >= contrast(acc, BLACK) else INK
acc_text = acc if contrast(acc, bg) >= 4.5 else mix(acc, BLACK, .3)

light = {
  'accent':       hx(acc),
  'accent-hover': hx(mix(acc, BLACK, .15)),
  'accent-light': hx(mix(acc, bg, .92)),
  'accent-text':  hx(acc_text),
  'background-0': hx(bg),
  'text-0':       hx(text),
}`;

export function How() {
  return (
    <section id="how" className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8 sm:py-32">
      <Reveal>
        <p className="mono text-[13px] text-flame">How it reads a page</p>
        <h2 className="kin mt-3 max-w-4xl text-[clamp(2.2rem,5.4vw,4.4rem)] text-coal">About 130 lines of Python. <span className="it text-stone">Five to thirty seconds a site.</span></h2>
      </Reveal>
      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.1fr] [&>*]:min-w-0">
        <ol className="space-y-0">
          {STEPS.map(([h, p], k) => (
            <Reveal key={h} delay={0.04 * k}>
              <li className="grid grid-cols-[2.5rem_1fr] gap-3 border-t border-line py-5">
                <span className="mono pt-0.5 text-[13px] text-flame">0{k + 1}</span>
                <div><h3 className="text-[19px] font-bold tracking-tight text-coal">{h}</h3><p className="mt-1 text-[15.5px] leading-relaxed text-ink/70">{p}</p></div>
              </li>
            </Reveal>
          ))}
        </ol>
        <Reveal delay={0.1}>
          <div className="sticky top-28 overflow-hidden rounded-[16px] border border-line bg-coal">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <span className="mono text-[12px] text-paper/50">tools/velt_from_url.py</span>
              <a href={`${REPO}/blob/main/tools/velt_from_url.py`} className="mono text-[12px] text-flame hover:underline">full source ↗</a>
            </div>
            <pre className="mono overflow-x-auto p-5 text-[12.5px] leading-[1.7] text-paper/80" data-lenis-prevent>{CODE}</pre>
          </div>
          <p className="mt-4 text-[14px] text-ink/60">Run on {THEMES.length} sites on 8 Dec 2026.{FAILED.length ? ` ${FAILED.join(", ")} didn't load from here, so it's left out.` : ""} Every token name is checked against Velt's CSS variables page; none are made up.</p>
        </Reveal>
      </div>
    </section>
  );
}

export function Next() {
  const rows = [
    ["Read the app, not just Figma", "Done here, on public pages", "Point it at a logged-in staging URL, and read the app's own CSS variables first when it has them."],
    ["Generate tokens and overrides", "Tokens done. Overrides next", "Add the class-level fixes your docs list (unread dot, resolved threads, sidebar scroll) when a site's style calls for them."],
    ["Preview before it ships", "Mock preview here", "Render the real SDK with injectCustomCss and screenshot light and dark, like the plugin already does for Figma."],
    ["Open the pull request", "Not built yet", "Write one stylesheet, open a PR with before and after shots attached. The Theme Playground could get an 'Import from URL' button off the same code."],
  ];
  return (
    <section id="next" className="border-t border-line bg-paper2 py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <p className="mono text-[13px] text-flame">At Velt</p>
          <h2 className="kin mt-3 max-w-4xl text-[clamp(2.2rem,5.4vw,4.4rem)] text-coal">Your job post, <span className="it text-stone">one line at a time.</span></h2>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-ink/75">The Frontend role asks for agents that read a customer's design system and app, write theme tokens and overrides, preview them and open a PR. Here's where this sample stands on each, said plainly.</p>
        </Reveal>
        <div className="mt-12">
          {rows.map(([a, b, c], k) => (
            <Reveal key={a} delay={0.05 * k}>
              <div className="grid gap-2 border-t border-ink/15 py-6 md:grid-cols-[1.1fr_0.8fr_1.6fr] md:gap-8">
                <h3 className="text-[20px] font-bold tracking-tight text-coal">{a}</h3>
                <p className={`text-[15px] font-semibold ${k === 0 ? "text-moss" : k === 3 ? "text-stone" : "text-sand"}`}>{b}</p>
                <p className="text-[15.5px] leading-relaxed text-ink/70">{c}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1}>
          <p className="mt-10 max-w-3xl text-[15px] leading-relaxed text-ink/60">Honest limits: these are marketing homepages, which can differ from the product inside. The comment box on this page is my own mock wired to your token names, not the Velt SDK. A big site-wide promo button can fool the accent pick, so a human still says yes before anything merges.</p>
        </Reveal>
      </div>
    </section>
  );
}

export function Wall() {
  return (
    <section aria-label="Velt customers" className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8">
      <p className="text-center text-[13px] font-semibold text-stone">Logos from Velt's own homepage. The script ran on six of them.</p>
      <div className="mt-6 grid grid-cols-3 items-center gap-x-6 gap-y-6 sm:grid-cols-4 lg:grid-cols-6 [&>*]:min-w-0">
        {LOGOS.map((n) => <img key={n} src={`./img/logo-${n}.png`} alt={n} loading="lazy" className="mx-auto h-12 w-auto max-w-full object-contain opacity-75 grayscale sm:h-14 sm:max-w-[170px]" />)}
      </div>
    </section>
  );
}

export function Final() {
  return (
    <section id="about" className="relative overflow-hidden bg-coal text-paper">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-flame/25 blur-[120px]" />
      <div className="relative mx-auto max-w-[1280px] px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <p className="mono text-[13px] text-paper/60">About me</p>
          <h2 className="kin mt-3 max-w-4xl text-[clamp(2.2rem,5.8vw,4.8rem)] leading-[1]">I'm Dhruv. I'd like to build <span className="it text-flame">the third door</span> with you.</h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-8 max-w-2xl space-y-4 text-[17px] leading-relaxed text-paper/80">
          <p>I'm 20, in Mumbai, and I've been building for the web for 5 years. At Soul Yatri I built the Jyotish app, now used by 5,000 astrologers, so I've shipped UI that other people have to live inside all day.</p>
          <p>This page took one evening: the script, the seven themes, and the site you're reading. That's the speed I'd bring to the theming agents.</p>
        </Reveal>
        <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-3">
          <a href="mailto:chindhru@gmail.com" className="btn bg-flame text-white">chindhru@gmail.com <Arrow className="h-4 w-4" /></a>
          <a href={REPO} className="btn border border-white/20 text-paper">The code</a>
          <a href={JOB} className="btn border border-white/20 text-paper">The role</a>
        </Reveal>
        <p className="mt-16 max-w-3xl text-[12px] leading-relaxed text-paper/45">Sample by Dhruv Paleja, not made by or for Velt. Screenshots of public homepages were taken on 8 Dec 2026 only to test the script. Logos and names belong to their owners. Token names and defaults: velt.dev/docs CSS variables reference.</p>
      </div>
    </section>
  );
}

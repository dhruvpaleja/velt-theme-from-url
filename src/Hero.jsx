import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { easeOut, Arrow } from "./motion.jsx";
import Dialog, { vars } from "./Dialog.jsx";
import { THEMES } from "./data.js";

function Typed({ text }) {
  const [n, setN] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) { setN(text.length); return; }
    setN(0);
    let i = 0;
    const id = setInterval(() => { i += 1; setN(i); if (i >= text.length) clearInterval(id); }, 45);
    return () => clearInterval(id);
  }, [text, reduce]);
  return <>{text.slice(0, n)}<span className="caret ml-px inline-block h-[1em] w-[2px] translate-y-[2px] bg-ink" /></>;
}

export default function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yShot = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const yCard = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const t = THEMES[i];

  useEffect(() => {
    if (paused || reduce) return;
    const id = setTimeout(() => setI((x) => (x + 1) % THEMES.length), 4200);
    return () => clearTimeout(id);
  }, [i, paused, reduce]);

  const words = ["No", "Figma", "file?"];
  return (
    <section ref={ref} className="relative mx-auto max-w-[1280px] px-5 pb-16 pt-10 sm:px-8 sm:pt-16">
      <h1 className="kin text-[clamp(3rem,10.5vw,9.6rem)] text-coal">
        {words.map((w, k) => (
          <motion.span key={w} className="mr-[0.22em] inline-block" initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1, delay: 0.08 * k, ease: easeOut }}>{w}</motion.span>
        ))}
        <br />
        <motion.span className="inline-block" initial={{ opacity: 0, y: 40, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 0.3, ease: easeOut }}>
          Your app <span className="it text-flame">already</span> is one.
        </motion.span>
      </h1>

      <div className="mt-8 grid gap-8 md:grid-cols-[1.1fr_1fr] md:items-end [&>*]:min-w-0">
        <motion.p className="max-w-[34rem] text-[clamp(1.05rem,1.6vw,1.3rem)] leading-relaxed text-ink/80" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.45, ease: easeOut }}>
          Velt's customization plugin turns a Figma design into a themed comment UI. Its own docs say it <em className="not-italic font-semibold text-ink">currently requires Figma</em>.
          Most teams adding comments have a live app, and no Figma frame of a comment box. So I built the other door: <b className="font-semibold text-ink">give it a URL, get a Velt theme.</b>
        </motion.p>
        <motion.div className="flex flex-wrap gap-3 md:justify-end" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.55, ease: easeOut }}>
          <a href="#try" className="btn bg-coal text-paper">Try it on 7 real sites <Arrow className="h-4 w-4" /></a>
          <a href="#how" className="btn border border-ink/20 text-ink">How it reads a page</a>
        </motion.div>
      </div>

      {/* live stage: a real screenshot, a pin, and a Velt-style thread themed from that page */}
      <div className="relative mt-12 sm:mt-16" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="mb-3 flex items-center gap-3 rounded-[12px] border border-line bg-white px-3 py-2.5 text-[14px] shadow-sm">
          <span className="flex gap-1.5" aria-hidden><i className="h-2.5 w-2.5 rounded-full bg-[#e5e4df]" /><i className="h-2.5 w-2.5 rounded-full bg-[#e5e4df]" /><i className="h-2.5 w-2.5 rounded-full bg-[#e5e4df]" /></span>
          <span className="mono min-w-0 flex-1 truncate text-ink"><span className="text-stone">https://</span><Typed text={t.host} /></span>
          <span className="mono hidden shrink-0 text-[12px] text-stone sm:inline">read in {t.seconds}s</span>
        </div>
        <motion.div style={{ y: reduce ? 0 : yShot }} className="relative aspect-[16/10] overflow-hidden rounded-[14px] border border-line bg-paper2">
          <AnimatePresence mode="popLayout">
            <motion.img key={t.shot} src={`./img/shot-${t.shot}.jpg`} alt={`${t.name} homepage, captured for this test`} className="absolute inset-0 h-full w-full object-cover object-top"
              initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: easeOut }} />
          </AnimatePresence>
          <motion.span key={"pin" + t.shot} style={{ ...vars(t), left: `${t.pin[0]}%`, top: `${t.pin[1]}%` }}
            className="pin absolute grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[50%_50%_50%_4px] text-[13px] font-bold shadow-lg ring-2 ring-white"
            initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5, type: "spring", stiffness: 320, damping: 18 }}>1</motion.span>
        </motion.div>
        <motion.div style={{ ...vars(t), y: reduce ? 0 : yCard }} className="relative z-10 mx-auto -mt-24 w-[min(92%,380px)] sm:absolute sm:bottom-[-36px] sm:right-[4%] sm:mt-0">
          <Dialog who={t.who} what={t.what} />
          <p className="mono mt-2 truncate text-[11.5px] text-stone">accent from {t.evidence.accent_from.replace(/\s+/g, " ").slice(0, 46)} · font {t.evidence.font}</p>
        </motion.div>
        <div className="mt-6 flex flex-wrap gap-2 sm:mt-14" role="tablist" aria-label="Pick a site">
          {THEMES.map((x, k) => (
            <button key={x.shot} role="tab" aria-selected={k === i} onClick={() => { setI(k); setPaused(true); }}
              className={`flex items-center gap-2 rounded-[8px] border px-3 py-1.5 text-[13px] font-semibold transition ${k === i ? "border-coal bg-coal text-paper" : "border-line bg-white text-ink hover:border-ink/40"}`}>
              <i className="h-3 w-3 rounded-[3px]" style={{ background: x.light.accent }} />{x.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

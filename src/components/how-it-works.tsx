"use client";

import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/i18n/context";
import type { Tone } from "@/i18n/types";
import { Bolt, Chat, FileIcon, Scale, Search } from "./icons";
import { Reveal, Rich, SectionHead } from "./ui";

const ICONS = [Bolt, FileIcon, Search, Scale, Chat];
const TONE: Record<Tone, string> = {
  dim: "text-[#8a8a8a]",
  ok: "text-[#7ee2a8]",
  no: "text-[#ff8b8b]",
  key: "text-[#e9c27d]",
};
const AUTO_MS = 4500;

export function HowItWorks() {
  const { dict } = useI18n();
  const t = dict.how;
  const STEPS = t.steps;
  const count = STEPS.length;
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);

  // Avança sozinho enquanto está na tela; para de vez no primeiro clique.
  useEffect(() => {
    if (!auto || !inView || reduce) return;
    const id = setInterval(() => setActive((a) => (a + 1) % count), AUTO_MS);
    return () => clearInterval(id);
  }, [auto, inView, count, reduce]);

  // No celular a trilha rola de lado: mantém o passo ativo à vista.
  useEffect(() => {
    const el = track.current?.children[active + 2];
    const box = track.current?.parentElement;
    if (!(el instanceof HTMLElement) || !box) return;
    box.scrollTo({
      left: el.offsetLeft - box.clientWidth / 2 + el.offsetWidth / 2,
      behavior: "smooth",
    });
  }, [active]);

  const step = STEPS[active];

  return (
    <section
      id="como-funciona"
      className="border-t border-line px-4 py-14 md:px-12 md:py-28"
    >
      <SectionHead n="02" label={t.label} title={t.title} text={t.text} />
      <Reveal>
        {/* biome-ignore lint/a11y/noStaticElementInteractions: só pausa o autoplay quando o mouse entra; não é um controle */}
        <div
          ref={ref}
          className="overflow-hidden rounded-[20px] border border-line bg-white"
          onPointerEnter={() => setAuto(false)}
          onFocus={() => setAuto(false)}
        >
          <div className="overflow-x-auto border-b border-line bg-soft">
            <div
              ref={track}
              className="relative grid min-w-[360px] grid-cols-5 px-4 pb-5 pt-7"
            >
              <span className="absolute left-[10%] right-[10%] top-[49px] h-0.5 bg-[#e0e0e0]" />
              <motion.span
                className="absolute left-[10%] top-[49px] h-0.5 bg-ink"
                animate={{ width: `${(active / (STEPS.length - 1)) * 80}%` }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              />
              {STEPS.map((s, i) => {
                const Icon = ICONS[i];
                const on = i <= active;
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={i === active}
                    onClick={() => {
                      setAuto(false);
                      setActive(i);
                    }}
                    className={`relative z-10 flex flex-col items-center gap-2 px-1 text-sm font-medium ${i === active ? "text-ink" : "text-mut"}`}
                  >
                    <motion.i
                      className="relative grid size-11 place-items-center rounded-full border"
                      animate={{
                        backgroundColor: on ? "#0d0d0d" : "#ffffff",
                        borderColor: on ? "#0d0d0d" : "#dcdcdc",
                        color: on ? "#ffffff" : "#3d3d3d",
                        scale: i === active ? 1.08 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {i === active && (
                        <motion.span
                          layoutId="node-ring"
                          className="absolute -inset-1.5 rounded-full border-2 border-brown/40"
                        />
                      )}
                      <Icon className="size-[19px]" />
                    </motion.i>
                    {s.name}
                    <small className="hidden text-center text-xs leading-tight text-mut md:block">
                      {s.hint}
                    </small>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="relative min-h-[260px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={step.id}
                className="grid items-start gap-6 p-6 md:grid-cols-[1fr_1.1fr] md:gap-12 md:p-9"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div>
                  <h3 className="mb-2.5 text-[26px] font-semibold tracking-tight">
                    {step.title}
                  </h3>
                  <ul className="list-disc space-y-1 pl-[18px] text-ink-2">
                    {step.points.map((p) => (
                      <li key={p}>
                        <Rich text={p} />
                      </li>
                    ))}
                  </ul>
                </div>
                <pre className="overflow-x-auto rounded-xl bg-[#0f0f0f] px-[18px] py-4 font-mono text-[13px] leading-[1.75] text-[#e8e8e8]">
                  {step.term.map((line, li) => (
                    <motion.span
                      key={`${step.id}-${line.map((t) => t[0]).join("")}-${li > 0 ? step.term[li - 1].length : 0}`}
                      className="block"
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + li * 0.08 }}
                    >
                      {line.map(([text, tone]) =>
                        tone ? (
                          <span key={text} className={TONE[tone]}>
                            {text}
                          </span>
                        ) : (
                          <span key={text}>{text}</span>
                        ),
                      )}
                      {line.length === 1 && line[0][0] === "" ? " " : null}
                    </motion.span>
                  ))}
                </pre>
              </motion.div>
            </AnimatePresence>
            {auto && inView && (
              <motion.span
                key={`bar-${active}`}
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-0.5 bg-brown/50"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: AUTO_MS / 1000, ease: "linear" }}
              />
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { useI18n } from "@/i18n/context";
import type { Step } from "@/i18n/types";
import { Bolt, Chat, FileIcon, Scale, Search } from "./icons";
import { Term } from "./term";
import { Reveal, Rich, Section, SectionHead, uniqueKeys } from "./ui";

const ICONS = [Bolt, FileIcon, Search, Scale, Chat];

const num = (i: number) => String(i + 1).padStart(2, "0");

function StepBody({ step, file }: { step: Step; file: string }) {
  const keys = uniqueKeys(step.points);
  return (
    <>
      <h3 className="text-[clamp(24px,2.6vw,32px)] font-semibold leading-tight tracking-tight">
        {step.title}
      </h3>
      <ul className="mt-4 grid gap-2.5 text-[15px] leading-relaxed text-ink-2">
        {step.points.map((p, i) => (
          <li key={keys[i]} className="flex gap-3">
            <span
              aria-hidden="true"
              className="mt-2 size-1 shrink-0 rounded-full bg-brown"
            />
            <span>
              <Rich text={p} />
            </span>
          </li>
        ))}
      </ul>
      <Term lines={step.term} title={file} className="mt-6" />
    </>
  );
}

// Título da barra do terminal de cada passo; a ordem dos passos é a mesma nos dois idiomas.
const FILE = [
  ".github/workflows/review.yml",
  ".github/bruinar.md",
  "bruinar",
  "bruinar",
  "github.com",
];

export function HowItWorks() {
  const { dict } = useI18n();
  const t = dict.how;
  const steps = t.steps;
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent) => {
    const d =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? 1
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? -1
          : 0;
    if (!d) return;
    e.preventDefault();
    const n = (active + d + steps.length) % steps.length;
    setActive(n);
    refs.current[n]?.focus();
  };

  const step = steps[active];

  return (
    <Section id="como-funciona" label={t.label}>
      <SectionHead n="03" label={t.label} title={t.title} text={t.text} />

      {/* Desktop: lista de passos à esquerda, painel de altura fixa à direita. */}
      <div className="hidden grid-cols-[320px_1fr] gap-10 lg:grid">
        <div
          role="tablist"
          aria-orientation="vertical"
          onKeyDown={onKey}
          className="grid content-start gap-1"
        >
          {steps.map((s, i) => {
            const Icon = ICONS[i];
            const on = i === active;
            return (
              <button
                key={s.id}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`how-tab-${i}`}
                aria-selected={on}
                aria-controls="how-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                className="group relative flex w-full items-start gap-4 rounded-xl px-4 py-3.5 text-left transition-colors hover:bg-soft"
              >
                {on ? (
                  <motion.span
                    layoutId="how-active"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-xl border border-line bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                ) : null}
                {on ? (
                  <motion.span
                    layoutId="how-bar"
                    aria-hidden="true"
                    className="absolute bottom-3 left-0 top-3 w-0.5 rounded-full bg-brown"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                ) : null}
                <span
                  className={`relative grid size-8 shrink-0 place-items-center rounded-full border transition-colors ${on ? "border-ink bg-ink text-white" : "border-[#dcdcdc] bg-white text-ink-2"}`}
                >
                  <Icon className="size-4" />
                </span>
                <span className="relative pt-0.5">
                  <b
                    className={`block text-[17px] font-semibold tracking-tight transition-colors ${on ? "text-ink" : "text-mut group-hover:text-ink-2"}`}
                  >
                    {s.name}
                  </b>
                  <span className="mt-0.5 block font-mono text-xs text-mut">
                    {s.hint}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
        <div
          role="tabpanel"
          id="how-panel"
          aria-labelledby={`how-tab-${active}`}
          className="min-h-[480px] rounded-2xl border border-line bg-white p-8"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <StepBody step={step} file={FILE[active]} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Celular e tablet: um cartão por passo. */}
      <ol className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:hidden">
        {steps.map((s, i) => (
          <li key={s.id}>
            <Reveal className="rounded-2xl border border-line bg-white p-5 sm:p-7">
              <p className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-mut">
                <span className="text-brown">{num(i)}</span>
                {s.name}
                <span className="text-mut normal-case tracking-normal">
                  · {s.hint}
                </span>
              </p>
              <StepBody step={s} file={FILE[i]} />
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

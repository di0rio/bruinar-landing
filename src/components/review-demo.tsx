"use client";

import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { DIFF } from "@/content";
import { useI18n } from "@/i18n/context";
import type { Finding } from "@/i18n/types";
import { Bear } from "./bear";
import { Check, NoServer, Replay, Scale } from "./icons";
import { Rich } from "./ui";

const EASE = [0.22, 1, 0.36, 1] as const;
const LINE_H = 24;

const SEV = {
  must: "bg-[#ffebe9] text-must",
  should: "bg-[#fff8c5] text-should",
};

function BotHeader({ finding }: { finding?: Finding }) {
  const { dict } = useI18n();
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-t-[10px] border-b border-line bg-[#fafafa] px-3 py-2 text-[13px]">
      <Bear className="size-[22px]" />
      <b className="font-semibold">bruinar</b>
      <span className="rounded-full border border-[#d6d6d6] px-1.5 text-[11px] text-mut">
        bot
      </span>
      {finding ? (
        <span
          className={`rounded-full px-2 py-0.5 text-[11.5px] font-semibold ${SEV[finding.sev]}`}
        >
          {finding.label}
        </span>
      ) : (
        <span className="text-mut">{dict.demo.reviewedNow}</span>
      )}
    </div>
  );
}

export function Comment({ finding }: { finding: Finding }) {
  const { dict } = useI18n();
  return (
    <div className="max-w-[680px] whitespace-normal rounded-[10px] border border-line bg-white font-sans text-sm leading-relaxed shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
      <BotHeader finding={finding} />
      <div className="space-y-1.5 px-3.5 py-3">
        <p className="font-semibold">
          <Rich text={finding.title} />
        </p>
        <p>
          <b>{dict.demo.case}</b> <Rich text={finding.caso} />
        </p>
        <p>
          <b>{dict.demo.fix}</b> <Rich text={finding.fix} />
        </p>
      </div>
    </div>
  );
}

// O diff é "lido" por uma faixa que desce as linhas; os achados aparecem quando ela termina.
function DiffPane({
  onReplay,
  focusOnMount,
}: {
  onReplay: () => void;
  focusOnMount: boolean;
}) {
  const { dict } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [phase, setPhase] = useState<"idle" | "scan" | "done">("idle");

  useEffect(() => {
    if (!inView) return;
    setPhase("scan");
    const t = setTimeout(() => setPhase("done"), 1700);
    return () => clearTimeout(t);
  }, [inView]);

  // O botão "de novo" some ao remontar; o foco volta para o diff em vez de cair no body.
  useEffect(() => {
    if (focusOnMount) ref.current?.focus();
  }, [focusOnMount]);

  return (
    <div className="m-3 overflow-hidden rounded-[10px] border border-line sm:m-[22px]">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-[#fafafa] px-3.5 py-2 font-mono text-[13px]">
        <span>src/editor/split.ts</span>
        <span className="flex shrink-0 items-center gap-3 whitespace-nowrap">
          <AnimatePresence mode="wait" initial={false}>
            {phase === "scan" ? (
              <motion.span
                key="scan"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-1.5 font-sans text-xs text-brown"
              >
                <motion.i
                  className="size-1.5 rounded-full bg-brown"
                  animate={{ opacity: [1, 0.2, 1] }}
                  transition={{
                    repeat: Number.POSITIVE_INFINITY,
                    duration: 0.9,
                  }}
                />
                {dict.demo.reading}
              </motion.span>
            ) : phase === "done" ? (
              <motion.button
                key="done"
                type="button"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={onReplay}
                className="inline-flex items-center gap-1 font-sans text-xs text-mut hover:text-ink"
              >
                <Replay className="size-3.5" />
                {dict.demo.replay}
              </motion.button>
            ) : null}
          </AnimatePresence>
          <span>
            <span className="text-add-ink">+5</span>{" "}
            <span className="text-must">−2</span>
          </span>
        </span>
      </div>
      <div
        ref={ref}
        tabIndex={-1}
        className="relative overflow-hidden font-mono text-[13px] outline-none [mask-image:linear-gradient(90deg,#000_calc(100%-28px),transparent)]"
        style={{ lineHeight: `${LINE_H}px` }}
      >
        {phase === "scan" && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-10 border-l-2 border-brown bg-brown/10"
            style={{ height: LINE_H }}
            initial={{ y: 0 }}
            animate={{ y: (DIFF.length - 1) * LINE_H }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
        )}
        {DIFF.map((d, i) => (
          <div key={`${d.kind}-${d.n}-${i > 0 ? DIFF[i - 1].n : 0}`}>
            <div
              className={`grid min-w-full grid-cols-[3em_1.4em_max-content] whitespace-pre ${d.kind === "add" ? "bg-add" : d.kind === "del" ? "bg-del" : ""}`}
            >
              <span className="pr-2.5 text-right text-[#a3a3a3]">{d.n}</span>
              <span>
                {d.kind === "add" ? "+" : d.kind === "del" ? "−" : " "}
              </span>
              <code>{d.code}</code>
            </div>
            <AnimatePresence>
              {phase === "done" && d.finding !== undefined && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: d.finding * 0.35,
                    ease: EASE,
                  }}
                  className="overflow-hidden"
                >
                  <motion.div
                    className="mx-3.5 mb-3 mt-2"
                    initial={{ y: -8, scale: 0.98 }}
                    animate={{ y: 0, scale: 1 }}
                    transition={{
                      type: "spring",
                      bounce: 0.35,
                      delay: d.finding * 0.35,
                    }}
                  >
                    <Comment finding={dict.demo.findings[d.finding]} />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}

function SummaryPane() {
  const { dict } = useI18n();
  const t = dict.demo;
  return (
    <div className="m-3 rounded-[10px] border border-line sm:m-[22px]">
      <BotHeader />
      <div className="px-3.5 py-3 text-sm leading-relaxed">
        <p className="text-mut">{t.summaryLabel}</p>
        <p className="mb-2.5 mt-1 text-xl font-semibold tracking-tight">
          {t.verdict}
        </p>
        <ul className="grid gap-2">
          {t.findings.map((f, i) => (
            <motion.li
              key={f.title}
              className="flex items-baseline gap-2.5"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.12 }}
            >
              <span
                className={`shrink-0 rounded-full px-2 py-0.5 text-[11.5px] font-semibold ${SEV[f.sev]}`}
              >
                {f.label}
              </span>
              <span>
                <b>{i + 1}.</b> <Rich text={f.title} />
              </span>
            </motion.li>
          ))}
        </ul>
        <p className="mt-3 text-mut">
          <Rich text={t.leftOut} />
        </p>
      </div>
    </div>
  );
}

function InvestigationPane() {
  const { dict } = useI18n();
  return (
    <ul className="m-3 overflow-hidden rounded-[10px] border border-line sm:m-[22px]">
      {dict.demo.investigation.map(([text, time], i) => (
        <motion.li
          key={time}
          className="grid grid-cols-[24px_1fr_auto] items-center gap-2.5 border-t border-line px-3.5 py-2.5 text-sm first:border-t-0"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.12 }}
        >
          <Check className="size-[18px] text-add-ink" />
          <span>
            <Rich text={text} />
          </span>
          <small className="font-mono text-xs text-mut">{time}</small>
        </motion.li>
      ))}
    </ul>
  );
}

function Sticker({
  icon,
  title,
  text,
  className,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
  className: string;
  delay: number;
}) {
  return (
    <motion.div
      className={`absolute z-20 hidden items-center gap-2.5 rounded-xl border border-[#e3e3e3] bg-white py-2 pl-2 pr-3 text-[13px] leading-tight shadow-[0_10px_24px_-10px_rgba(0,0,0,0.2)] md:flex ${className}`}
      initial={{ opacity: 0, scale: 0.6 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ type: "spring", bounce: 0.5, delay }}
    >
      <motion.span
        className="flex items-center gap-2.5"
        animate={{ y: [0, -5, 0] }}
        transition={{
          duration: 4,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay,
        }}
      >
        <span className="grid size-[30px] place-items-center rounded-lg bg-tan text-brown">
          {icon}
        </span>
        <span>
          <b className="block font-semibold">{title}</b>
          {text}
        </span>
      </motion.span>
    </motion.div>
  );
}

export function ReviewDemo() {
  const { dict } = useI18n();
  const t = dict.demo;
  const [tab, setTab] = useState(0);
  // Trocar a key remonta o diff e roda a leitura de novo.
  const [run, setRun] = useState(0);
  const reduce = useReducedMotion();

  return (
    <section
      aria-label={t.label}
      className="relative bg-[linear-gradient(#fff_0_34%,var(--color-soft)_34%)] px-4 pb-14 md:px-12 md:pb-20"
    >
      <div
        role="tablist"
        aria-label={t.label}
        className="mx-auto mb-7 flex w-max max-w-full gap-1 overflow-x-auto rounded-full border border-line bg-white p-1"
      >
        {t.tabs.map((label, i) => (
          <button
            key={label}
            type="button"
            role="tab"
            id={`demo-tab-${i}`}
            aria-selected={tab === i}
            aria-controls="demo-panel"
            tabIndex={tab === i ? 0 : -1}
            onClick={() => setTab(i)}
            onKeyDown={(e) => {
              // Setas movem entre abas, como em qualquer tablist.
              const d =
                e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
              if (!d) return;
              const next = (i + d + t.tabs.length) % t.tabs.length;
              setTab(next);
              document.getElementById(`demo-tab-${next}`)?.focus();
            }}
            className={`relative min-h-10 whitespace-nowrap rounded-full px-3 text-[13px] font-medium transition-colors sm:px-4 sm:text-sm ${tab === i ? "text-white" : "text-ink-2 hover:text-ink"}`}
          >
            {tab === i && (
              <motion.span
                layoutId="tab-pill"
                className="absolute inset-0 rounded-full bg-ink"
                transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
              />
            )}
            <span className="relative">{label}</span>
          </button>
        ))}
      </div>

      <div className="relative mx-auto max-w-[1060px]">
        <Sticker
          icon={<NoServer className="size-[17px]" />}
          title={t.stickers.noServer.title}
          text={t.stickers.noServer.text}
          className="-left-3.5 -top-6 -rotate-3"
          delay={0.2}
        />
        <Sticker
          icon={<Scale className="size-[17px]" />}
          title={t.stickers.concrete.title}
          text={t.stickers.concrete.text}
          className="-right-3.5 -top-5 rotate-3"
          delay={0.4}
        />
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-2xl border border-[#e3e3e3] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_30px_70px_-28px_rgba(0,0,0,0.25)]"
        >
          <div className="flex items-center gap-3.5 border-b border-line bg-[#fcfcfc] px-3.5 py-3">
            <div className="flex gap-1.5">
              <i className="size-[11px] rounded-full bg-[#e2e2e2]" />
              <i className="size-[11px] rounded-full bg-[#e2e2e2]" />
              <i className="size-[11px] rounded-full bg-[#e2e2e2]" />
            </div>
            <div className="mx-auto max-w-[420px] flex-1 truncate rounded-md bg-[#f3f3f3] px-2.5 py-1 text-center text-[12.5px] text-mut">
              {t.address}
            </div>
            <div className="w-[45px]" />
          </div>
          <div className="border-b border-line px-4 pb-3.5 pt-4 sm:px-[22px]">
            <h3 className="text-[19px] font-semibold tracking-tight">
              {t.prTitle} <span className="font-normal text-mut">#58</span>
            </h3>
            <p className="mt-1.5 flex flex-wrap items-center gap-2 text-[13px] text-mut">
              <span className="rounded-full bg-[#1f883d] px-2.5 py-0.5 text-xs font-semibold text-white">
                {t.open}
              </span>
              {t.prMeta}
            </p>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={tab}
              role="tabpanel"
              id="demo-panel"
              aria-labelledby={`demo-tab-${tab}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
            >
              {tab === 0 ? (
                <DiffPane
                  key={run}
                  focusOnMount={run > 0}
                  onReplay={() => setRun((r) => r + 1)}
                />
              ) : tab === 1 ? (
                <SummaryPane />
              ) : (
                <InvestigationPane />
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
      <p className="mt-4 text-center text-[13px] text-mut">{t.footnote}</p>
    </section>
  );
}

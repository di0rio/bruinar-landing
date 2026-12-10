"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { useState } from "react";
import { APP_URL, INSTALL_URL, OWNER_URL } from "@/content";
import { useI18n } from "@/i18n/context";
import { Bear } from "./bear";
import { Check, Warn } from "./icons";
import { Comment } from "./review-demo";
import { CopyButton, Reveal, Rich, SectionHead } from "./ui";

const SECTION = "border-t border-line px-4 py-14 md:px-12 md:py-28";
const CELL = "p-3 md:px-[18px] md:py-4";
const EASE = [0.22, 1, 0.36, 1] as const;

function WinList({
  title,
  items,
  mine = false,
}: {
  title: string;
  items: string[];
  mine?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-line bg-white p-5">
      <h3 className="mb-2 flex items-center gap-2 text-lg font-semibold tracking-tight">
        {mine ? <Bear className="size-6" /> : null}
        {title}
      </h3>
      <ul className="grid gap-2 text-[15px] text-ink-2">
        {items.map((x) => (
          <li key={x} className="flex gap-2.5">
            <Check className="mt-1 size-4 shrink-0" />
            {x}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Compare() {
  const { dict } = useI18n();
  const t = dict.compare;
  return (
    <section id="comparacao" className={SECTION}>
      <SectionHead n="03" label={t.label} title={t.title} text={t.text} />
      <Reveal className="rounded-3xl border border-line bg-soft p-3 md:p-8">
        <div className="overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full border-collapse text-[13.5px] [overflow-wrap:anywhere] md:text-[15px]">
            <thead>
              <tr className="text-left text-sm">
                <td className={`w-[16%] ${CELL}`} />
                <th scope="col" className={`font-semibold text-brown ${CELL}`}>
                  <span className="inline-flex items-center gap-2">
                    <Bear className="size-[22px]" />
                    Bruinar
                  </span>
                </th>
                <th scope="col" className={`font-semibold ${CELL}`}>
                  CodeRabbit
                </th>
              </tr>
            </thead>
            <tbody>
              {t.rows.map(([k, a, b], i) => (
                <motion.tr
                  key={k}
                  className="border-t border-line align-top"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.07 }}
                >
                  <th
                    scope="row"
                    className={`text-left font-normal text-mut ${CELL}`}
                  >
                    {k}
                  </th>
                  <td className={`bg-[#fcfaf8] font-medium ${CELL}`}>{a}</td>
                  <td className={CELL}>{b}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-3.5 grid gap-3.5 md:grid-cols-2">
          <WinList title={t.winsBruinar} items={t.winsBruinarList} mine />
          <WinList title={t.winsOther} items={t.winsOtherList} />
        </div>
        <p className="mt-3.5 text-[13px] text-mut">{t.note}</p>
      </Reveal>
    </section>
  );
}

export function Install() {
  const { dict } = useI18n();
  const t = dict.install;
  return (
    <section id="instalar" className={SECTION}>
      <SectionHead n="04" label={t.label} title={t.title} text={t.text} />
      <ol className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {t.steps.map((s, i) => (
          <motion.li
            key={s.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}
            className="flex h-full flex-col gap-2 rounded-2xl border border-line p-5"
          >
            <span className="font-mono text-[13px] text-brown">0{i + 1}</span>
            <h3 className="text-lg font-semibold tracking-tight">{s.title}</h3>
            <p className="text-[14.5px] text-mut">{s.text}</p>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-line bg-soft py-1 pl-3 pr-1 font-mono text-[13px]">
              {s.copy ? (
                <>
                  <span className="min-w-[150px] flex-1 break-all">
                    {s.copy}
                  </span>
                  <CopyButton value={s.copy} />
                </>
              ) : (
                <a
                  href={INSTALL_URL}
                  className="py-1.5 underline underline-offset-[3px]"
                >
                  github.com/apps/bruinar
                </a>
              )}
            </div>
          </motion.li>
        ))}
      </ol>
      <Reveal className="mt-3.5 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full border-collapse text-[13.5px] md:text-[15px]">
          <thead>
            <tr className="text-left text-sm">
              <th scope="col" className={`font-semibold ${CELL}`}>
                {t.piece}
              </th>
              <th scope="col" className={`font-semibold text-brown ${CELL}`}>
                {t.purpose}
              </th>
            </tr>
          </thead>
          <tbody>
            {t.pieces.map(([k, v]) => (
              <tr key={k} className="border-t border-line align-top">
                <td
                  className={`w-[34%] break-all font-mono text-[13.5px] ${CELL}`}
                >
                  {k}
                </td>
                <td className={`text-mut ${CELL}`}>
                  <Rich text={v} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
      <Reveal className="mt-3.5 flex items-start gap-2.5 rounded-xl bg-[#fff5f4] px-4 py-3.5 text-[14.5px] text-[#8a1c1c]">
        <Warn className="mt-0.5 size-[18px] shrink-0" />
        <span>
          <Rich text={t.warning} />
        </span>
      </Reveal>
    </section>
  );
}

export function Roadmap() {
  const { dict } = useI18n();
  const t = dict.roadmap;
  return (
    <section id="depois" className={SECTION}>
      <SectionHead n="05" label={t.label} title={t.title} text={t.text} />
      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {t.items.map(([tag, title, text], i) => (
          <Reveal key={title} delay={i * 0.08} className="bg-white p-[22px]">
            <span className="mb-3 inline-block rounded-full border border-line px-2 py-0.5 font-mono text-xs text-mut">
              {tag}
            </span>
            <h3 className="mb-1.5 text-[17px] font-semibold tracking-tight">
              {title}
            </h3>
            <p className="text-[14.5px] text-mut">{text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

// O card do final inclina com o ponteiro e o urso acorda e olha para ele.
export function FinalCta() {
  const { dict } = useI18n();
  const t = dict.final;
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-8, 8]), {
    stiffness: 150,
    damping: 18,
  });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [6, -6]), {
    stiffness: 150,
    damping: 18,
  });
  const lookX = useSpring(useTransform(px, [-0.5, 0.5], [-6, 6]));
  const lookY = useSpring(useTransform(py, [-0.5, 0.5], [-5, 5]));
  const [awake, setAwake] = useState(false);
  // MotionValue ignora o MotionConfig: com movimento reduzido, o card não inclina.
  const reduce = useReducedMotion();

  return (
    <section className={SECTION}>
      <Reveal>
        <div className="grid items-center gap-8 overflow-hidden rounded-[28px] bg-tan p-7 md:grid-cols-2 md:p-16">
          <div>
            <h2 className="text-balance text-[clamp(34px,4.4vw,54px)] font-semibold leading-[1.04] tracking-[-0.045em]">
              {t.title}
            </h2>
            <div className="mb-6 mt-5 flex flex-wrap gap-2">
              {t.pills.map((p) => (
                <span
                  key={p}
                  className="rounded-full bg-white px-3 py-1 text-sm"
                >
                  {p}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={APP_URL}
                className="inline-flex min-h-12 items-center rounded-full bg-ink px-6 text-[15px] font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                {t.primary}
              </a>
              <a
                href="#instalar"
                className="inline-flex min-h-12 items-center rounded-full border border-[#dcdcdc] bg-white px-6 text-[15px] font-semibold transition-colors hover:bg-soft"
              >
                {t.secondary}
              </a>
            </div>
          </div>
          <div
            className="pt-10 [perspective:1000px] md:pt-0"
            onPointerMove={(e) => {
              if (e.pointerType !== "mouse" || reduce) return;
              const r = e.currentTarget.getBoundingClientRect();
              px.set((e.clientX - r.left) / r.width - 0.5);
              py.set((e.clientY - r.top) / r.height - 0.5);
            }}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setAwake(true);
            }}
            onPointerLeave={() => {
              setAwake(false);
              px.set(0);
              py.set(0);
            }}
          >
            <motion.div
              style={{ rotateX, rotateY }}
              className="relative rotate-[1.5deg] shadow-[0_24px_48px_-20px_rgba(80,50,20,0.35)]"
            >
              <Bear
                className="absolute -right-2 -top-12 z-10 size-20 rotate-12 drop-shadow-sm md:-right-4"
                open={awake}
                lookX={lookX}
                lookY={lookY}
              />
              <Comment finding={dict.demo.findings[0]} />
            </motion.div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  const { dict } = useI18n();
  const t = dict.footer;
  return (
    <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-line px-4 py-7 text-sm text-mut md:px-12">
      <a
        href="#topo"
        className="flex items-center gap-2.5 text-[17px] font-semibold tracking-tight text-ink"
      >
        <Bear className="size-[30px]" />
        Bruinar
      </a>
      <nav aria-label={t.navLabel} className="flex gap-5">
        <a href={APP_URL} className="hover:text-ink">
          {t.app}
        </a>
        <a href={OWNER_URL} className="hover:text-ink">
          {t.owner}
        </a>
      </nav>
      <span>{t.tagline}</span>
    </footer>
  );
}

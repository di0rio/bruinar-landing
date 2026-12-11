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
import {
  BTN_PRIMARY,
  BTN_ROW,
  BTN_SECONDARY,
  CopyButton,
  Reveal,
  Rich,
  Section,
  SectionHead,
} from "./ui";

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
    <Section id="comparacao" label={t.label}>
      <SectionHead n="04" label={t.label} title={t.title} text={t.text} />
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
    </Section>
  );
}

export function Install() {
  const { dict } = useI18n();
  const t = dict.install;
  return (
    <Section id="instalar" label={t.label}>
      <SectionHead n="05" label={t.label} title={t.title} text={t.text} />
      <ol className="grid grid-cols-[minmax(0,1fr)] gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {t.steps.map((s, i) => (
          <motion.li
            key={s.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
            className="spot relative isolate flex h-full flex-col gap-2 rounded-2xl border border-line bg-white p-5 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_8px_24px_-14px_rgb(0_0_0/0.1)] transition-shadow duration-300 hover:shadow-[0_1px_2px_rgb(0_0_0/0.05),0_16px_32px_-16px_rgb(0_0_0/0.16)]"
            onPointerMove={(e) => {
              const b = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty(
                "--mx",
                `${e.clientX - b.left}px`,
              );
              e.currentTarget.style.setProperty(
                "--my",
                `${e.clientY - b.top}px`,
              );
            }}
          >
            <span className="font-mono text-[13px] text-brown">0{i + 1}</span>
            <h3 className="text-lg font-semibold tracking-tight">{s.title}</h3>
            <p className="mb-4 min-h-[66px] text-[14.5px] leading-snug text-mut">
              {s.text}
            </p>
            <div className="mt-auto flex h-11 items-center justify-between gap-1 rounded-[10px] border border-line bg-soft pl-3 pr-1 font-mono text-[13px]">
              <span
                title={s.copy}
                className="min-w-0 flex-1 overflow-hidden whitespace-nowrap [mask-image:linear-gradient(90deg,#000_calc(100%-24px),transparent)]"
              >
                {s.copy}
              </span>
              {s.link ? (
                <a
                  href={INSTALL_URL}
                  className="inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-md px-2 text-xs text-mut transition-colors hover:bg-white hover:text-ink"
                >
                  {t.open} ↗
                </a>
              ) : (
                <CopyButton value={s.copy} />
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
    </Section>
  );
}

export function Roadmap() {
  const { dict } = useI18n();
  const t = dict.roadmap;
  return (
    <Section id="depois" label={t.label}>
      <SectionHead n="06" label={t.label} title={t.title} text={t.text} />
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
    </Section>
  );
}

// No final o urso acorda e olha para o ponteiro; o card fica parado.
export function FinalCta() {
  const { dict } = useI18n();
  const t = dict.final;
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const lookX = useSpring(useTransform(px, [-0.5, 0.5], [-6, 6]));
  const lookY = useSpring(useTransform(py, [-0.5, 0.5], [-5, 5]));
  const [awake, setAwake] = useState(false);
  // MotionValue ignora o MotionConfig: com movimento reduzido, o card não inclina.
  const reduce = useReducedMotion();

  return (
    <Section label={t.title}>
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
            <div className={BTN_ROW}>
              <a href={APP_URL} className={BTN_PRIMARY}>
                {t.primary}
              </a>
              <a href="#instalar" className={BTN_SECONDARY}>
                {t.secondary}
              </a>
            </div>
          </div>
          <div
            className="pt-10 md:pt-0"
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
            <div className="relative rotate-[1.5deg] shadow-[0_24px_48px_-20px_rgba(80,50,20,0.35)]">
              <Bear
                className="absolute -right-2 -top-12 z-10 size-20 rotate-12 drop-shadow-sm md:-right-4"
                open={awake}
                lookX={lookX}
                lookY={lookY}
              />
              <Comment finding={dict.demo.findings[0]} />
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

export function Footer() {
  const { dict } = useI18n();
  const t = dict.footer;
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-[1200px] overflow-hidden border-x border-line">
        <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-7 text-sm text-mut md:px-12">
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
        </div>
        {/* Marca gigante que se dissolve no fundo; é decoração, o nome já está acima. */}
        <div
          aria-hidden="true"
          className="select-none text-center text-[clamp(88px,22vw,300px)] font-semibold leading-[0.8] tracking-[-0.06em] text-[#efefef] [mask-image:linear-gradient(#000_10%,transparent_92%)]"
        >
          Bruinar
        </div>
      </div>
    </footer>
  );
}

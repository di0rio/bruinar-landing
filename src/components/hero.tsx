"use client";

import { motion, type Variants } from "motion/react";
import { APP_URL } from "@/content";
import { useI18n } from "@/i18n/context";
import { Arrow, Check, GitHub } from "./icons";
import { CopyButton } from "./ui";

const EASE = [0.22, 1, 0.36, 1] as const;

const line: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055, delayChildren: 0.15 } },
};
const word: Variants = {
  hidden: { y: 28, filter: "blur(6px)" },
  show: {
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: EASE },
  },
};
const fade = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: EASE },
});

export function Hero() {
  const { dict } = useI18n();
  const t = dict.hero;
  const lead = t.lead.split(" ");
  return (
    <header
      id="topo"
      className="relative px-4 pb-10 pt-14 text-center md:px-12 md:pt-24"
    >
      <motion.p
        className="absolute right-6 top-5 hidden rotate-[-6deg] text-right font-hand text-[22px] leading-none text-mut md:block lg:right-20"
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, duration: 0.5 }}
      >
        {t.star}
        <svg
          viewBox="0 0 60 40"
          className="ml-auto mt-1 block h-10 w-[60px]"
          aria-hidden="true"
        >
          <motion.path
            d="M54 4C40 6 22 14 14 32M14 32l-2-10M14 32l9-5"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 1.9, duration: 0.7 }}
          />
        </svg>
      </motion.p>

      <motion.a
        href="#como-funciona"
        {...fade(0)}
        className="inline-flex items-center gap-2 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-3 text-sm transition-colors hover:border-[#d9d9d9]"
      >
        <b className="rounded-full bg-tan px-2.5 py-0.5 text-xs font-semibold text-brown">
          {t.chipTag}
        </b>
        {t.chip}
        <Arrow className="size-3.5" />
      </motion.a>

      <motion.h1
        variants={line}
        initial="hidden"
        animate="show"
        className="mx-auto mt-6 max-w-[14ch] text-balance text-[clamp(40px,6.6vw,80px)] font-semibold leading-[0.98] tracking-[-0.05em]"
      >
        {lead.map((w, i) => (
          <motion.span
            key={`${w}-${lead.slice(0, i).join(" ").length}`}
            variants={word}
            className="inline-block"
          >
            {w}&nbsp;
          </motion.span>
        ))}
        <motion.span
          variants={word}
          className="relative isolate inline-block whitespace-nowrap"
        >
          <motion.span
            aria-hidden="true"
            className="hl-bar absolute inset-x-[-0.04em] bottom-[-0.02em] -z-10 h-[0.18em] origin-left"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1, duration: 0.8, ease: EASE }}
          />
          <span className="relative">{t.marked}</span>
        </motion.span>
      </motion.h1>

      <motion.p
        {...fade(0.7)}
        className="mx-auto mt-6 max-w-[44ch] text-[clamp(17px,1.6vw,20px)] text-mut"
      >
        {t.text}
      </motion.p>

      <motion.div
        {...fade(0.85)}
        className="mt-8 flex flex-wrap justify-center gap-2.5"
      >
        <a
          href={APP_URL}
          className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-semibold text-white shadow-[0_8px_24px_-10px_rgba(0,0,0,0.5)] transition-transform hover:-translate-y-0.5"
        >
          <GitHub className="size-4" />
          {t.primary}
        </a>
        <a
          href="#como-funciona"
          className="inline-flex min-h-12 items-center rounded-full border border-[#dcdcdc] bg-white px-6 text-[15px] font-semibold transition-colors hover:bg-soft"
        >
          {t.secondary}
        </a>
      </motion.div>

      <motion.p
        {...fade(1)}
        className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm text-mut"
      >
        {t.installLine}
        <code className="font-mono text-ink">/bruinar</code>
        <CopyButton value="/bruinar" />
      </motion.p>

      <motion.ul
        {...fade(1.1)}
        className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-1.5 text-sm text-ink-2"
      >
        {t.checks.map((c) => (
          <li key={c} className="inline-flex items-center gap-1.5">
            <Check className="size-[15px] text-brown" />
            {c}
          </li>
        ))}
      </motion.ul>
    </header>
  );
}

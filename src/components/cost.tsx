"use client";

import { motion } from "motion/react";
import { useI18n } from "@/i18n/context";
import { Bear } from "./bear";
import { Nodes, SpotCard } from "./fx";
import { Code, Lock, NoServer, Skip } from "./icons";
import { Reveal, Section } from "./ui";

const ICONS = [NoServer, Code, Lock, Skip];

// Urso dormindo com "z" subindo em loop, ao lado do preço.
function SleepingBear() {
  return (
    <div
      aria-hidden="true"
      className="absolute right-[-26px] top-3 w-[72px] rotate-[10deg] md:right-6 md:top-10 md:w-[clamp(120px,15vw,200px)]"
    >
      <motion.div
        animate={{ rotate: [0, -3, 0], y: [0, 3, 0] }}
        transition={{
          duration: 4,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      >
        <Bear className="w-full" />
      </motion.div>
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="absolute left-[-6%] top-[4%] font-hand text-2xl text-mut"
          style={{ fontSize: 18 + i * 6 }}
          initial={{ opacity: 0, x: 0, y: 0 }}
          animate={{ opacity: [0, 1, 0], x: [0, -14, -24], y: [0, -26, -50] }}
          transition={{
            duration: 3,
            repeat: Number.POSITIVE_INFINITY,
            delay: i * 1,
            ease: "easeOut",
          }}
        >
          z
        </motion.span>
      ))}
    </div>
  );
}

export function Cost() {
  const { dict } = useI18n();
  const t = dict.cost;
  return (
    <Section
      id="custo"
      label={t.label}
      innerClassName="overflow-hidden text-center"
    >
      <Nodes />
      <SleepingBear />
      <Reveal>
        <p className="mb-3.5 flex justify-center gap-2.5 font-mono text-[13px] text-mut">
          <span className="text-brown">02</span>
          {t.label}
        </p>
        <h2 className="text-[clamp(48px,8vw,104px)] font-semibold leading-[0.95] tracking-[-0.055em]">
          {t.amount} <span className="text-brown">{t.extra}</span>
          <br />
          {t.perReview}
        </h2>
        <p className="mx-auto mt-5 max-w-[46ch] text-lg text-mut">{t.text}</p>
      </Reveal>
      <div className="mt-12 grid gap-3.5 text-left sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
        {t.cards.map(({ title, text }, i) => {
          const Icon = ICONS[i];
          return (
            <Reveal key={title} delay={i * 0.08}>
              <SpotCard className="h-full p-5 transition-shadow hover:shadow-[0_16px_40px_-24px_rgba(0,0,0,0.3)]">
                <div className="mb-4 grid size-11 place-items-center rounded-xl bg-soft">
                  <Icon className="size-[22px]" />
                </div>
                <h3 className="mb-1.5 text-lg font-semibold tracking-tight">
                  {title}
                </h3>
                <p className="text-[14.5px] text-mut">{text}</p>
              </SpotCard>
            </Reveal>
          );
        })}
      </div>
      <p className="mx-auto mt-8 max-w-[64ch] font-mono text-xs leading-relaxed text-mut">
        * {t.footnote}
      </p>
    </Section>
  );
}

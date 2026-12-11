"use client";

import { motion } from "motion/react";
import { DIFF } from "@/content";
import { fill, useI18n } from "@/i18n/context";
import { Nodes, SpotCard } from "./fx";
import { Term } from "./term";
import { Reveal, Rich, Section, SectionHead, uniqueKeys } from "./ui";

function TileText({ title, text }: { title: string; text: string }) {
  return (
    <div>
      <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
      <p className="mt-1.5 text-[14.5px] leading-relaxed text-mut">{text}</p>
    </div>
  );
}

// Altura única da vitrine de cada cartão; o título e o texto vão sempre embaixo.
const VIS = "h-[240px] shrink-0";

function Tile({
  title,
  text,
  children,
  className = "",
  vis = "flex min-h-0 flex-1 flex-col justify-center",
}: {
  title: string;
  text: string;
  children: React.ReactNode;
  className?: string;
  vis?: string;
}) {
  return (
    <SpotCard className={`flex h-full flex-col gap-5 p-5 ${className}`}>
      <Nodes />
      <div className={vis}>{children}</div>
      <TileText title={title} text={text} />
    </SpotCard>
  );
}

// Entrada em sequência: cada item aparece uma vez, quando entra na tela.
const rise = (i: number) => ({
  initial: { opacity: 0, y: 8 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.6 },
  transition: { duration: 0.4, delay: 0.08 * i },
});

// Log estilo Resend: o que passou na prova contra o que foi descartado.
function SignalLog() {
  const { dict } = useI18n();
  const t = dict.bento.log;
  const ok = t.lines.filter(([k]) => k === "ok").length;
  const no = t.lines.length - ok;
  const keys = uniqueKeys(t.lines.map(([k, x]) => k + x));
  return (
    <Tile title={t.heading} text={t.text} className="lg:col-span-2" vis={VIS}>
      <div className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-soft">
        <div className="flex items-center justify-between gap-3 border-b border-line bg-white px-4 py-2.5 font-mono text-xs">
          <span className="flex items-center gap-2 text-ink-2">
            <i className="pulse-dot size-1.5 rounded-full bg-add-ink" />
            {t.title}
          </span>
          <span className="text-mut">
            {fill(t.count, { ok: String(ok), no: String(no) })}
          </span>
        </div>
        <ul className="grid flex-1 content-evenly px-4 py-2 font-mono text-[12.5px]">
          {t.lines.map(([kind, text], i) => (
            <motion.li
              key={keys[i]}
              {...rise(i)}
              className="flex min-w-0 gap-2.5 rounded-md px-2 py-1 transition-colors hover:bg-white"
            >
              {kind === "ok" ? (
                <>
                  <span className="shrink-0 text-add-ink">✓ {t.proven}</span>
                  <span className="min-w-0 truncate text-ink">{text}</span>
                </>
              ) : (
                <>
                  <span className="shrink-0 text-mut">– {t.dropped}</span>
                  <span className="min-w-0 truncate text-mut line-through decoration-[#d0d0d0]">
                    {text}
                  </span>
                </>
              )}
            </motion.li>
          ))}
        </ul>
        <p className="border-t border-line px-4 py-2 font-mono text-[11px] text-mut">
          {t.caption}
        </p>
      </div>
    </Tile>
  );
}

function MiniDiff() {
  const { dict } = useI18n();
  const f = dict.demo.findings[0];
  const lines = DIFF;
  return (
    <Tile {...dict.bento.diff} vis={VIS}>
      <div className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white font-mono text-[11.5px] leading-[19px]">
        <div className="grid flex-1 content-start py-1.5">
          {lines.map((d, i) => (
            <motion.div
              key={`${d.n}${d.code}`}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.6 }}
              transition={{ staggerChildren: 0 }}
              className={
                d.kind === "add" ? "bg-add" : d.kind === "del" ? "bg-del" : ""
              }
            >
              <motion.div
                variants={{
                  hidden: { clipPath: "inset(0 100% 0 0)" },
                  show: { clipPath: "inset(0 0% 0 0)" },
                }}
                transition={{ duration: 0.5, delay: 0.15 * i, ease: "easeOut" }}
                className="grid grid-cols-[2.2em_1.2em_minmax(0,1fr)] whitespace-pre text-ink"
              >
                <span className="pr-2 text-right text-mut">{d.n}</span>
                <span>
                  {d.kind === "add" ? "+" : d.kind === "del" ? "-" : ""}
                </span>
                <code className="overflow-hidden text-ellipsis">{d.code}</code>
              </motion.div>
            </motion.div>
          ))}
        </div>
        <motion.div
          {...rise(lines.length + 1)}
          className="mt-auto border-t border-line bg-soft px-3 py-2.5 font-sans text-[12.5px] leading-snug text-ink"
        >
          <span className="mr-2 rounded-full bg-del px-2 py-0.5 text-[11px] font-semibold text-must">
            {f.label}
          </span>
          <Rich text={f.title} />
        </motion.div>
      </div>
    </Tile>
  );
}

function Triggers() {
  const { dict } = useI18n();
  const t = dict.bento.triggers;
  return (
    <Tile title={t.title} text={t.text}>
      <div className="flex flex-wrap gap-2 font-mono text-[12px]">
        {t.chips.map((c, i) => (
          <motion.span
            key={c}
            {...rise(i)}
            className="cursor-default rounded-full border border-[#e6d5c0] bg-tan px-3 py-1 text-brown transition-[background-color,border-color] duration-200 hover:border-brown hover:bg-white"
          >
            {c}
          </motion.span>
        ))}
        <motion.span
          {...rise(t.chips.length)}
          className="cursor-default rounded-full border border-[#f3c9cc] bg-del px-3 py-1 text-must transition-[background-color,border-color] duration-200 hover:border-must hover:bg-white"
        >
          ✕ {t.never}
        </motion.span>
      </div>
    </Tile>
  );
}

export function Bento() {
  const { dict } = useI18n();
  const t = dict.bento;
  return (
    <Section id="sinal" label={t.label}>
      <SectionHead n="01" label={t.label} title={t.title} text={t.text} />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <SignalLog />
        </Reveal>
        <Reveal delay={0.08}>
          <MiniDiff />
        </Reveal>
        <Reveal>
          <Tile {...t.actions}>
            <Term
              lines={dict.how.steps[0].term.slice(1)}
              title=".github/workflows/review.yml"
              className="h-full"
            />
          </Tile>
        </Reveal>
        <Reveal delay={0.08}>
          <Tile {...t.method}>
            <Term
              lines={dict.how.steps[1].term.slice(1)}
              title=".github/bruinar.md"
              className="h-full"
            />
          </Tile>
        </Reveal>
        <Reveal delay={0.16}>
          <Triggers />
        </Reveal>
      </div>
    </Section>
  );
}

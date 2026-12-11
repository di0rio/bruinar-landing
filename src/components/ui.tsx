"use client";

import { AnimatePresence, motion } from "motion/react";
import { Fragment, useEffect, useRef, useState } from "react";
import { fill, useI18n } from "@/i18n/context";
import { Check, CopyIcon } from "./icons";

// Chave estável para listas de texto que podem repetir: "x", "x#1", ...
export function uniqueKeys(items: string[]) {
  const seen = new Map<string, number>();
  return items.map((s) => {
    const n = seen.get(s) ?? 0;
    seen.set(s, n + 1);
    return n ? `${s}#${n}` : s;
  });
}

// Texto com `código` entre crases vira <code>, sem innerHTML.
export function Rich({ text }: { text: string }) {
  let pos = 0;
  return text.split(/(`[^`]+`)/).map((part) => {
    const key = pos;
    pos += part.length + 1;
    return part.startsWith("`") ? (
      <code
        key={key}
        className="rounded bg-soft px-1 py-px font-mono text-[0.88em] text-ink"
      >
        {part.slice(1, -1)}
      </code>
    ) : (
      <Fragment key={key}>{part}</Fragment>
    );
  });
}

export function CopyButton({
  value,
  className = "",
}: {
  value: string;
  className?: string;
}) {
  const { dict } = useI18n();
  const [state, setState] = useState<"idle" | "ok" | "fail">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setState("ok");
    } catch {
      setState("fail");
    }
    // Um clique novo reinicia o prazo; o timer antigo não pode apagar o aviso novo.
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 1600);
  };
  return (
    <motion.button
      type="button"
      onClick={copy}
      whileTap={{ scale: 0.94 }}
      aria-label={
        state === "idle" ? fill(dict.copy.aria, { value }) : undefined
      }
      className={`inline-flex min-h-8 items-center gap-1.5 rounded-md px-2 font-mono text-xs transition-colors hover:bg-soft hover:text-ink ${state === "ok" ? "text-add-ink" : "text-mut"} ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={state}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.15 }}
          className="inline-flex"
        >
          {state === "ok" ? (
            <Check className="size-3.5" />
          ) : (
            <CopyIcon className="size-3.5" />
          )}
        </motion.span>
      </AnimatePresence>
      <output>
        {state === "ok"
          ? dict.copy.done
          : state === "fail"
            ? dict.copy.fail
            : dict.copy.idle}
      </output>
    </motion.button>
  );
}

// Botões: preto com brilho interno no topo; branco com anel e sombra. Sem transform,
// para não brigar com nenhuma animação do pai.
export const BTN =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold transition-[background-color,box-shadow] duration-200";
export const BTN_PRIMARY = `${BTN} bg-ink text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.22),0_1px_2px_rgb(0_0_0/0.3),0_8px_20px_-8px_rgb(0_0_0/0.45)] hover:bg-[#2a2a2a]`;
export const BTN_SECONDARY = `${BTN} bg-white text-ink shadow-[0_0_0_1px_rgb(0_0_0/0.08),0_1px_2px_rgb(0_0_0/0.06),0_4px_12px_-4px_rgb(0_0_0/0.08)] hover:bg-soft`;
// Linha de botões: gap fixo e quebra limpa no celular.
export const BTN_ROW = "flex flex-wrap items-center gap-3";

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// A linha de divisão ocupa a largura toda; o conteúdo fica na coluna com bordas.
export function Section({
  id,
  label,
  className = "",
  innerClassName = "",
  children,
}: {
  id?: string;
  label?: string;
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-label={label}
      className={`relative border-t border-line ${className}`}
    >
      <div
        className={`relative isolate mx-auto max-w-[1200px] border-x border-line px-4 py-16 md:px-12 md:py-28 ${innerClassName}`}
      >
        {children}
      </div>
    </section>
  );
}

export function Eyebrow({
  n,
  children,
  className = "",
}: {
  n: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-mut ${className}`}
    >
      <span className="text-brown">{n}</span>
      <span aria-hidden="true" className="text-[#c8c8c8]">
        /
      </span>
      {children}
    </p>
  );
}

export function SectionHead({
  n,
  label,
  title,
  text,
}: {
  n: string;
  label: string;
  title: string;
  text: string;
}) {
  return (
    <Reveal className="mb-10 md:mb-14">
      <Eyebrow n={n} className="mb-4">
        {label}
      </Eyebrow>
      <div className="grid items-end gap-5 md:grid-cols-[1.1fr_1fr] md:gap-16">
        <h2 className="text-balance text-[clamp(32px,4.6vw,56px)] font-semibold leading-[1.04] tracking-[-0.04em]">
          {title}
        </h2>
        <p className="max-w-[46ch] text-base text-mut md:text-lg">{text}</p>
      </div>
    </Reveal>
  );
}

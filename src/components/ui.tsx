"use client";

import { AnimatePresence, motion } from "motion/react";
import { Fragment, useEffect, useRef, useState } from "react";
import { fill, useI18n } from "@/i18n/context";
import { Check, CopyIcon } from "./icons";

// Texto com `código` entre crases vira <code>, sem innerHTML.
export function Rich({ text }: { text: string }) {
  let pos = 0;
  return text.split(/(`[^`]+`)/).map((part) => {
    const key = pos;
    pos += part.length + 1;
    return part.startsWith("`") ? (
      <code key={key} className="font-mono text-[0.9em]">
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
    <button
      type="button"
      onClick={copy}
      aria-label={
        state === "idle" ? fill(dict.copy.aria, { value }) : undefined
      }
      className={`inline-flex min-h-8 items-center gap-1.5 rounded-md px-1.5 text-[13px] font-medium text-mut transition-colors hover:bg-soft hover:text-ink ${className}`}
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
            <Check className="size-3.5 text-add-ink" />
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
    </button>
  );
}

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
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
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
      <p className="mb-3.5 flex gap-2.5 font-mono text-[13px] text-mut">
        <span className="text-brown">{n}</span>
        {label}
      </p>
      <div className="grid items-end gap-6 md:grid-cols-[1.1fr_1fr] md:gap-16">
        <h2 className="text-balance text-[clamp(34px,4.6vw,56px)] font-semibold leading-[1.04] tracking-[-0.035em]">
          {title}
        </h2>
        <p className="max-w-[46ch] text-lg text-mut">{text}</p>
      </div>
    </Reveal>
  );
}

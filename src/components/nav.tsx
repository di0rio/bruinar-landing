"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { APP_URL, REPO_URL } from "@/content";
import { useI18n } from "@/i18n/context";
import { Bear } from "./bear";
import { GitHub } from "./icons";

// O urso da marca pisca de vez em quando: abre o olho por um instante.
function BlinkingBear() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let close: ReturnType<typeof setTimeout> | undefined;
    const id = setInterval(() => {
      setOpen(true);
      close = setTimeout(() => setOpen(false), 900);
    }, 5200);
    return () => {
      clearInterval(id);
      clearTimeout(close);
    };
  }, []);
  return <Bear className="size-[30px]" open={open} />;
}

export function Nav() {
  const { dict, lang } = useI18n();
  const { scrollY } = useScroll();
  const [stuck, setStuck] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setStuck(y > 24));
  const t = dict.nav;
  const links = [
    ["#como-funciona", t.links.how],
    ["#comparacao", t.links.compare],
    ["#instalar", t.links.install],
    ["#depois", t.links.next],
  ] as const;
  const other = lang === "en" ? "/pt-br" : "/";

  // O keycap do botão anuncia o atalho; ele abre o mesmo link do botão.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "i" || e.metaKey || e.ctrlKey || e.altKey) return;
      const el = e.target;
      if (
        el instanceof HTMLElement &&
        (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))
      )
        return;
      window.location.assign(APP_URL);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3">
      <motion.nav
        aria-label={t.label}
        className="pointer-events-auto flex w-full max-w-[880px] items-center gap-5 rounded-full border py-1.5 pl-4 pr-1.5 backdrop-blur-xl"
        initial={false}
        animate={{
          backgroundColor: stuck
            ? "rgba(255,255,255,0.85)"
            : "rgba(255,255,255,0)",
          borderColor: stuck ? "#ebebeb" : "rgba(235,235,235,0)",
          boxShadow: stuck
            ? "0 8px 30px -12px rgba(13,13,13,0.18)"
            : "0 0 0 rgba(13,13,13,0)",
        }}
        transition={{ duration: 0.25 }}
      >
        <a
          href="#topo"
          className="flex items-center gap-2.5 rounded-full text-[17px] font-semibold tracking-tight"
        >
          <BlinkingBear />
          Bruinar
        </a>
        <div className="hidden gap-1 text-sm text-ink-2 lg:flex">
          {links.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="rounded-full px-3 py-1.5 transition-colors hover:bg-soft hover:text-ink"
            >
              {label}
            </a>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-1.5">
          <a
            href={other}
            hrefLang={lang === "en" ? "pt-BR" : "en"}
            aria-label={t.switchLabel}
            title={t.switchLabel}
            className="inline-flex min-h-9 items-center rounded-full px-2.5 font-mono text-[13px] text-ink-2 transition-colors hover:bg-soft hover:text-ink"
          >
            {t.switchTo}
          </a>
          <a
            href={REPO_URL}
            className="inline-flex min-h-9 items-center gap-2 rounded-full px-2.5 text-sm text-ink-2 transition-colors hover:bg-soft hover:text-ink"
          >
            <GitHub className="size-4" />
            <span className="hidden sm:inline">{t.openSource}</span>
            <span className="sr-only sm:hidden">{t.openSource}</span>
          </a>
          <a
            href={APP_URL}
            title={t.shortcut}
            className="hidden min-h-9 items-center gap-2 rounded-full bg-ink pl-4 pr-2 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.22),0_1px_2px_rgb(0_0_0/0.3)] transition-colors hover:bg-[#2a2a2a] sm:inline-flex"
          >
            {t.install}
            <span
              aria-hidden="true"
              className="hidden size-5 place-items-center rounded-[5px] bg-white/15 font-mono text-[11px] font-medium shadow-[inset_0_-1px_0_rgb(255_255_255/0.2)] sm:grid"
            >
              I
            </span>
          </a>
        </div>
      </motion.nav>
    </div>
  );
}

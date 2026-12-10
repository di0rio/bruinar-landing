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
  useMotionValueEvent(scrollY, "change", (y) => setStuck(y > 8));
  const t = dict.nav;
  const links = [
    ["#como-funciona", t.links.how],
    ["#comparacao", t.links.compare],
    ["#instalar", t.links.install],
    ["#depois", t.links.next],
  ] as const;
  const other = lang === "en" ? "/pt-br" : "/";

  return (
    <motion.nav
      aria-label={t.label}
      className="sticky top-0 z-50 border-b backdrop-blur-md"
      animate={{
        backgroundColor: stuck
          ? "rgba(255,255,255,0.85)"
          : "rgba(255,255,255,1)",
        borderColor: stuck ? "#ebebeb" : "rgba(235,235,235,0)",
      }}
      transition={{ duration: 0.2 }}
    >
      <div className="mx-auto flex max-w-[1200px] items-center gap-7 px-4 py-3 md:px-12">
        <a
          href="#topo"
          className="flex items-center gap-2.5 text-[17px] font-semibold tracking-tight"
        >
          <BlinkingBear />
          Bruinar
        </a>
        <div className="hidden gap-6 text-sm text-ink-2 lg:flex">
          {links.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="transition-colors hover:text-ink"
            >
              {label}
            </a>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-2.5">
          <a
            href={other}
            hrefLang={lang === "en" ? "pt-BR" : "en"}
            aria-label={t.switchLabel}
            title={t.switchLabel}
            className="inline-flex min-h-[38px] items-center rounded-[10px] px-2.5 font-mono text-[13px] text-ink-2 transition-colors hover:bg-soft hover:text-ink"
          >
            {t.switchTo}
          </a>
          <a
            href={REPO_URL}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-[10px] border border-line px-3 text-sm transition-colors hover:bg-soft"
          >
            <GitHub className="size-4" />
            <span className="hidden sm:inline">{t.openSource}</span>
            <span className="sr-only sm:hidden">{t.openSource}</span>
          </a>
          <a
            href={APP_URL}
            className="hidden min-h-[38px] items-center rounded-full bg-ink px-4 text-sm font-semibold text-white transition-transform hover:-translate-y-px sm:inline-flex"
          >
            {t.install}
          </a>
        </div>
      </div>
    </motion.nav>
  );
}

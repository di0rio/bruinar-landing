"use client";

import "lenis/dist/lenis.css";
import { ReactLenis } from "lenis/react";
import { MotionConfig, useReducedMotion } from "motion/react";

// "user" respeita prefers-reduced-motion nas animações. MotionValues ligados a
// scroll ou ponteiro não passam por aqui: cada componente checa useReducedMotion.
export function Providers({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <MotionConfig reducedMotion="user">
      {/* Quem pediu menos movimento fica com a rolagem nativa. O offset
          compensa a nav fixa, já que o Lenis ignora scroll-padding-top. */}
      {reduce ? (
        children
      ) : (
        <ReactLenis root options={{ lerp: 0.1, anchors: { offset: -72 } }}>
          {children}
        </ReactLenis>
      )}
    </MotionConfig>
  );
}

"use client";

import { MotionConfig } from "motion/react";

// "user" respeita prefers-reduced-motion nas animações. MotionValues ligados a
// scroll ou ponteiro não passam por aqui: cada componente checa useReducedMotion.
export function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

"use client";

import { type MotionValue, motion } from "motion/react";

type BearProps = {
  className?: string;
  open?: boolean;
  lookX?: MotionValue<number>;
  lookY?: MotionValue<number>;
};

// Mesmo traço do avatar do App: cabeça inclinada, olhos fechados até alguém chamar.
export function Bear({ className, open = false, lookX, lookY }: BearProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <g
        transform="rotate(-16 100 105)"
        stroke="#141414"
        strokeWidth={13}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#fff"
      >
        <circle cx={46} cy={54} r={25} />
        <circle cx={154} cy={54} r={25} />
        <path
          d="M34 58q3-13 16-14M150 44q13 1 16 14"
          fill="none"
          strokeWidth={8}
        />
        <ellipse cx={100} cy={114} rx={80} ry={66} />
        <motion.path
          d="M56 104h22M122 104h22"
          strokeWidth={9}
          initial={false}
          animate={{ opacity: open ? 0 : 1 }}
          transition={{ duration: 0.12 }}
        />
        <motion.g
          fill="#141414"
          stroke="none"
          initial={false}
          animate={{ opacity: open ? 1 : 0 }}
          transition={{ duration: 0.12 }}
          style={{ x: lookX, y: lookY }}
        >
          <circle cx={67} cy={102} r={9} />
          <circle cx={133} cy={102} r={9} />
        </motion.g>
        <ellipse cx={100} cy={146} rx={31} ry={24} strokeWidth={10} />
        <path d="M92 135h16" strokeWidth={10} />
        <path
          d="M100 139v10M100 149l-8 6M100 149l8 6"
          strokeWidth={6}
          fill="none"
        />
      </g>
    </svg>
  );
}

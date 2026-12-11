"use client";

// Os "+" dos cantos dão o ar de planta técnica ao cartão.
export function Nodes() {
  const pos = [
    "left-0 top-0 -translate-x-1/2 -translate-y-1/2",
    "right-0 top-0 translate-x-1/2 -translate-y-1/2",
    "bottom-0 left-0 -translate-x-1/2 translate-y-1/2",
    "bottom-0 right-0 translate-x-1/2 translate-y-1/2",
  ];
  return pos.map((p) => (
    <i
      key={p}
      aria-hidden="true"
      className={`pointer-events-none absolute z-10 grid size-3 place-items-center font-mono text-[11px] not-italic leading-none text-[#c8c8c8] ${p}`}
    >
      +
    </i>
  ));
}

// Cartão que aquece o fundo perto do ponteiro (estilo em .spot).
export function SpotCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`spot relative isolate overflow-hidden rounded-2xl border border-line bg-white shadow-[0_1px_2px_rgb(0_0_0/0.04),0_8px_24px_-14px_rgb(0_0_0/0.1)] transition-shadow duration-300 hover:shadow-[0_1px_2px_rgb(0_0_0/0.05),0_16px_32px_-16px_rgb(0_0_0/0.16)] ${className}`}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      {children}
    </div>
  );
}

import type { TermLine, Tone } from "@/i18n/types";
import { uniqueKeys } from "./ui";

const TONE: Record<Tone, string> = {
  dim: "text-[#8a8a8a]",
  ok: "text-[#7ee2a8]",
  no: "text-[#ff8b8b]",
  key: "text-[#e9c27d]",
};

// Terminal com as linhas do dicionário. `title` vira a barra de cima.
export function Term({
  lines,
  title,
  className = "",
}: {
  lines: TermLine[];
  title?: string;
  className?: string;
}) {
  const keys = uniqueKeys(lines.map((l) => l.map((p) => p[0]).join("")));
  return (
    <div
      className={`flex flex-col overflow-hidden rounded-xl bg-[#0f0f0f] ${className}`}
    >
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        <i className="size-2 rounded-full bg-white/15" />
        <i className="size-2 rounded-full bg-white/15" />
        <i className="size-2 rounded-full bg-white/15" />
        {title ? (
          <span className="ml-2 truncate font-mono text-[11.5px] text-[#8a8a8a]">
            {title}
          </span>
        ) : null}
      </div>
      <pre className="flex min-h-0 flex-1 flex-col justify-center overflow-hidden whitespace-pre px-4 py-3.5 [mask-image:linear-gradient(90deg,#000_calc(100%-28px),transparent)] font-mono text-[12.5px] leading-[1.75] text-[#e8e8e8]">
        {lines.map((line, i) => {
          const parts = uniqueKeys(line.map((p) => p[0]));
          return (
            <span key={keys[i]} className="block">
              {line.map(([text, tone], j) => (
                <span key={parts[j]} className={tone ? TONE[tone] : ""}>
                  {text}
                </span>
              ))}
              {line.length === 1 && line[0][0] === "" ? " " : null}
            </span>
          );
        })}
      </pre>
    </div>
  );
}

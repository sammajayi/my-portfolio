import { ArrowRight02Icon } from "hugeicons-react";
import type { WinEntry } from "@/app/data/wins";

export default function WinList({ wins }: { wins: WinEntry[] }) {
  return (
    <ul className="space-y-1">
      {wins.map((win) => {
        const title = (
          <span
            className={
              win.prize
                ? "font-display text-xl font-bold leading-snug text-foreground"
                : "text-base leading-snug text-foreground"
            }
          >
            {win.title}
          </span>
        );
        const row = "grid min-h-11 grid-cols-[3.5rem_1fr_auto] items-baseline gap-x-3 py-2.5";

        return (
          <li key={win.title}>
            {win.link ? (
              <a
                href={win.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`${row} group rounded underline-offset-4 hover:underline`}
              >
                <span className="text-sm tabular-nums text-muted">{win.date}</span>
                {title}
                <ArrowRight02Icon size={16} aria-hidden="true" className="-rotate-45 self-center text-muted group-hover:text-foreground" />
              </a>
            ) : (
              <div className={row}>
                <span className="text-sm tabular-nums text-muted">{win.date}</span>
                {title}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

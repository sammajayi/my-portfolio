import Link from "next/link";
import { wins } from "@/app/data/wins";
import WinList from "@/components/WinList";

export default function WinsSection() {
  return (
    <section id="wins" className="scroll-mt-24">
      <h2 className="mb-6 text-2xl font-bold">Wins</h2>
      <WinList wins={wins.slice(0, 5)} />
      <Link
        href="/wins"
        className="mt-4 inline-flex min-h-11 items-center rounded text-base font-semibold text-foreground underline hover:text-muted"
      >
        See all wins
      </Link>
    </section>
  );
}

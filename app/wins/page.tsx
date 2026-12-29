import Link from "next/link";
import { wins } from "@/app/data/wins";
import WinList from "@/components/WinList";

export default function WinsPage() {
  return (
    <div className="mx-auto w-full max-w-2xl px-6 py-12 sm:px-8 sm:pt-20">
      <h1 className="text-4xl font-bold tracking-tight">Wins</h1>
      <p className="mt-4 text-base leading-7 text-muted">
        Hackathons, bounties and milestones from my work in Web3.
      </p>
      <div className="mt-10">
        <WinList wins={wins} />
      </div>
      <Link href="/" className="mt-10 inline-flex min-h-11 items-center rounded text-base text-muted underline hover:text-foreground">
        Back to home
      </Link>
    </div>
  );
}

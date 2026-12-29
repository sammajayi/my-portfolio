export type ProjectLink = {
  type: "github" | "live";
  href: string;
};

export type Project = {
  name: string;
  description: string;
  links: ProjectLink[];
  /** Shown as the large card above the list. */
  featured?: { image: string; imageAlt: string };
};

export const projects: Project[] = [
  {
    name: "Byro",
    description: "Event and community management tool. Find events, sell tickets, and check guests in. Built with Next.js, Django, Privy, Base blockchain, Supabase, Paystack.",
    featured: {
      image: "/images/projects/byro.png",
      imageAlt: "Byro: Go out. Host it. Keep the memory.",
    },
    links: [
      { type: "github", href: "https://github.com/sammajayi/byro" },
      { type: "live", href: "https://usebyro.com" },
    ],
  },
  {
    name: "SideQuest",
    description: "Real-world quests around Nigeria that get you out of the house, no account needed. Built with Next.js, Supabase, Tailwind.",
    links: [
      { type: "live", href: "https://letsidequest.xyz" },
    ],
  },
  {
    name: "LearnIt",
    description: "Learn French or Spanish in short daily lessons and earn GoodDollar (G$) rewards on Celo. Built with Next.js, Privy, Solidity, Foundry.",
    links: [
      { type: "github", href: "https://github.com/sammajayi/learnit" },
      { type: "live", href: "https://app.uselearnit.xyz" },
    ],
  },
  {
    name: "RangeZone",
    description: "Prediction market built during a Rootstock bootcamp. Features an oracle workaround and state machine architecture.",
    links: [
      { type: "github", href: "https://github.com/sammajayi/rangezone" },
    ],
  },
  {
    name: "Nabit",
    description: "Web3 marketplace on Farcaster and Base App.",
    links: [
      { type: "github", href: "https://github.com/sammajayi/nabit" },
    ],
  },
  {
    name: "Anonymous Guestbook",
    description: "A public message board where anyone can post, but nobody can tell who posted what.",
    links: [
      { type: "github", href: "https://github.com/sammajayi/Anonymous-guestbook" },
      { type: "live", href: "https://anonymous-guestbook.vercel.app/" },
    ],
  },
];

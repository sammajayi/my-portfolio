export type WinEntry = {
  title: string;
  link?: string;
  date?: string;
  /** Won a prize or bounty; shown larger in the list. */
  prize?: boolean;
};

export const wins: WinEntry[] = [
  {
    title: "Build & Show with the Ledger Agent Stack",
    link: "https://x.com/sammajayi/status/2065134942728691935?s=20",
    date: "2026",
  },
  {
    title: "Rootstock Developer Program",
    link: "https://explorer.rootstock.io/ras/attestation/0x8ad03012abab6c56eb55b3715625bc522faeb5059a0e8a5543ee94fcd17f6d30",
    date: "2026",
  },
  {
    title: "Volunteered at DEVCONNECT 2025",
    link: "https://devconnect.org",
    date: "2025",
  },
  {
    title: "ETHGlobal Hackathon Bounty",
    link: "https://ethglobal.com",
    prize: true,
    date: "2025",
  },
  {
    title: "Bounty winner: Integrating Privy with a Rootstock dApp",
    prize: true,
    link: "https://x.com/sammajayi/status/1981747381679919545?s=20",
    date: "2025",
  },
  {
    title: "Getting NIGHT Tokens: Exchanges, Bridging & Wallet Funding on Mainnet",
    link: "https://x.com/sammajayi/status/2053182295419330955?s=20",
    date: "2024",
  },
  {
    title: "Bounty winner: Intro to Rootstock for Beginners",
    prize: true,
    link: "https://x.com/sammajayi/status/1892682411596566932?s=20",
    date: "2024",
  },
  {
    title: "Byro Launch",
    link: "https://github.com/sammajayi/byro",
    date: "2024",
  },
];

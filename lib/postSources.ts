import type { PostSource } from "@/lib/fetchPosts";

export const sourceLabels: Record<PostSource, string> = {
  sanity: "Sanity",
  hashnode: "Hashnode",
  devto: "Dev.to",
  substack: "Substack",
  medium: "Medium",
};

export const sourceStyles: Record<PostSource, string> = {
  sanity: "bg-foreground text-background",
  hashnode: "bg-[#2962ff] text-white",
  devto: "bg-surface-soft text-foreground ring-1 ring-white/20",
  substack: "bg-[#ff6719] text-black",
  medium: "bg-black text-white ring-1 ring-white/20",
};

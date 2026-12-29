"use client";

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <label className="block">
      <span className="sr-only">Search posts</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        type="search"
        name="q"
        autoComplete="off"
        spellCheck={false}
        placeholder="Search title, excerpt, or tags…"
        className="h-12 w-full rounded-md border border-alabaster-grey bg-surface px-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus-visible:border-bright-marine focus-visible:ring-4 focus-visible:ring-[var(--ring)]"
      />
    </label>
  );
}

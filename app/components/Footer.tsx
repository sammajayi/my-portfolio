const links = [
  { label: "GitHub", href: "https://github.com/sammajayi" },
  { label: "LinkedIn", href: "https://linkedin.com/in/sammajayi" },
  { label: "X", href: "https://x.com/sammajayi" },
  { label: "Email", href: "mailto:samuelajayi554@gmail.com" },
];

export default function Footer() {
  return (
    <footer className="mx-auto flex w-full max-w-2xl flex-col gap-2 px-6 pb-32 pt-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <p className="text-sm text-muted">© {new Date().getFullYear()} Samuel Ajayi</p>
      <ul className="-mx-2 flex flex-wrap">
        {links.map(({ label, href }) => (
          <li key={label}>
            <a
              href={href}
              {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded px-2 text-sm text-foreground underline hover:text-muted"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}

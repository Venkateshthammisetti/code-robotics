import { IconWhatsapp } from "../icons";
import { WHATSAPP_URL } from "../lib/contact";

const links = [
  { href: "#about", label: "Trainer" },
  { href: "#courses", label: "Courses" },
  { href: "#build", label: "Build" },
  { href: "#skills", label: "Skills" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-copper/15 bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-blink rounded-full bg-signal" />
          </span>
          <span className="font-mono text-[13px] uppercase tracking-[0.2em] text-ink">
            Code<span className="text-mute">•</span>Robotics
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-xs uppercase tracking-[0.15em] text-mute transition-colors hover:text-signal"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-signal px-4 py-2 text-sm font-semibold text-bg transition-transform hover:scale-[1.03] active:scale-95"
        >
          <IconWhatsapp className="h-4 w-4" />
          <span className="hidden sm:inline">Book a demo</span>
          <span className="sm:hidden">Demo</span>
        </a>
      </div>
    </header>
  );
}

import { IconWhatsapp } from "../icons";
import { WHATSAPP_URL } from "../lib/contact";

export default function Footer() {
  return (
    <footer className="border-t border-copper/15">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-10 text-center sm:flex-row sm:justify-between sm:text-left sm:px-8">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-mute">
          Code<span className="text-copper">•</span>Robotics — from the first line
          of code to real-world creations
        </span>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-mute transition-colors hover:text-signal"
        >
          <IconWhatsapp className="h-3.5 w-3.5" />
          WhatsApp
        </a>
      </div>
    </footer>
  );
}

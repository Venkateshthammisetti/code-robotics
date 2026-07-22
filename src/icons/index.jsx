// A small hand-drawn set of schematic-style line icons, kept to one stroke
// weight and one visual language (rounded joins, no fills) so the icon set
// reads as a single component library rather than mixed glyphs.

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function IconGame({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <rect x="2.5" y="7.5" width="19" height="10" rx="4" />
      <path d="M7 10v4M5 12h4" />
      <circle cx="16" cy="10.8" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="18.2" cy="13" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconPhone({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.2" />
      <path d="M10.5 18.2h3" />
    </svg>
  );
}

export function IconWindow({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <rect x="2.5" y="4.5" width="19" height="15" rx="1.6" />
      <path d="M2.5 8.5h19" />
      <circle cx="5.3" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="7.2" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconGlobeWeb({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.6 2.6 4 5.7 4 9s-1.4 6.4-4 9c-2.6-2.6-4-5.7-4-9s1.4-6.4 4-9z" />
    </svg>
  );
}

export function IconBotArm({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <circle cx="5" cy="19" r="2" />
      <path d="M5 17V12h6l4-4" />
      <circle cx="15" cy="8" r="1.6" fill="currentColor" stroke="none" />
      <path d="M15 8h4v4" />
    </svg>
  );
}

export function IconChip({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <rect x="7" y="7" width="10" height="10" rx="1.4" />
      <path d="M9.5 7V3.5M14.5 7V3.5M9.5 21v-3.5M14.5 21v-3.5M7 9.5H3.5M7 14.5H3.5M21 9.5h-3.5M21 14.5h-3.5" />
    </svg>
  );
}

export function IconBolt({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M12.5 2.5 5 14h5.5L11 21.5 19 10h-5.5z" />
    </svg>
  );
}

export function IconSpark({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.4 2.4M15.6 15.6 18 18M18 6l-2.4 2.4M8.4 15.6 6 18" />
      <circle cx="12" cy="12" r="2.6" />
    </svg>
  );
}

export function IconWhatsapp({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" stroke="none">
      <path d="M12.02 2C6.5 2 2.02 6.48 2.02 12c0 1.86.5 3.6 1.4 5.1L2 22l5.06-1.4A9.94 9.94 0 0 0 12.02 22C17.55 22 22 17.52 22 12S17.55 2 12.02 2Zm5.86 14.2c-.25.7-1.44 1.34-1.98 1.4-.5.06-1.14.08-1.84-.12-.42-.12-.96-.3-1.66-.6-2.92-1.26-4.82-4.18-4.97-4.38-.14-.2-1.2-1.6-1.2-3.06s.76-2.18 1.03-2.48c.26-.3.58-.36.78-.36h.56c.18 0 .42-.02.66.5.25.55.84 1.94.92 2.08.08.14.13.3.02.5-.1.2-.16.32-.31.5-.15.18-.32.4-.46.54-.15.14-.31.3-.14.6.18.3.78 1.29 1.68 2.09 1.16 1.03 2.13 1.36 2.43 1.5.3.16.47.13.65-.07.18-.2.76-.88.96-1.18.2-.3.4-.24.66-.14.28.1 1.76.83 2.06.98.3.15.5.22.58.35.08.14.08.76-.17 1.44Z" />
    </svg>
  );
}

export function IconArrowRight({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

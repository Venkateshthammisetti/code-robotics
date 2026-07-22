import { motion, useReducedMotion } from "framer-motion";
import { viewportOnce } from "../lib/motion";

export default function CircuitDivider({ label }) {
  const reduce = useReducedMotion();

  return (
    <div className="relative flex items-center gap-4 py-2" aria-hidden="true">
      <span className="h-2 w-2 shrink-0 rounded-full bg-copper shadow-copperGlow" />
      <svg viewBox="0 0 100 2" preserveAspectRatio="none" className="h-[2px] w-full flex-1 text-copper/40">
        <motion.line
          x1="0"
          y1="1"
          x2="100"
          y2="1"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="1 5"
          initial={reduce ? undefined : { pathLength: 0, opacity: 0 }}
          whileInView={reduce ? undefined : { pathLength: 1, opacity: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 1, ease: "easeInOut" }}
        />
      </svg>
      {label ? (
        <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
          {label}
        </span>
      ) : null}
      <span className="h-2 w-2 shrink-0 rounded-full bg-signal shadow-glow" />
    </div>
  );
}

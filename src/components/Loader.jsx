import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

// Boot sequence for the site: cycles through words from the trainer's own
// vocabulary, then zooms through the last one into the page itself.
const WORDS = ["Learn.", "Build.", "Debug.", "Create.", "Innovate."];
const WORD_MS = 380;
const HOLD_MS = 260;
const ZOOM_MS = 650;

export default function Loader({ onComplete }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [zooming, setZooming] = useState(false);
  const isLast = index === WORDS.length - 1;

  useEffect(() => {
    if (!isLast) {
      const t = setTimeout(() => setIndex((i) => i + 1), reduce ? WORD_MS / 2 : WORD_MS);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setZooming(true), reduce ? HOLD_MS / 2 : HOLD_MS);
    return () => clearTimeout(t);
  }, [index, isLast, reduce]);

  useEffect(() => {
    if (!zooming) return;
    const t = setTimeout(onComplete, reduce ? 250 : ZOOM_MS);
    return () => clearTimeout(t);
  }, [zooming, reduce, onComplete]);

  return (
    <motion.div
      role="status"
      aria-live="polite"
      className="pcb-field fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-bg"
      exit={{ opacity: 0, transition: { duration: 0.35, ease: "easeOut" } }}
    >
      <span className="sr-only">Loading</span>
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          aria-hidden="true"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
          animate={
            zooming
              ? reduce
                ? { opacity: 0 }
                : { opacity: 0, scale: 16, transition: { duration: ZOOM_MS / 1000, ease: [0.6, 0, 1, 1] } }
              : reduce
                ? { opacity: 1 }
                : { opacity: 1, y: 0, scale: 1, transition: { duration: 0.26, ease: "easeOut" } }
          }
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10, transition: { duration: 0.16 } }}
          className={`font-display text-5xl font-bold tracking-tight sm:text-7xl ${
            isLast ? "text-copper" : "text-ink"
          }`}
        >
          {WORDS[index]}
        </motion.span>
      </AnimatePresence>
    </motion.div>
  );
}

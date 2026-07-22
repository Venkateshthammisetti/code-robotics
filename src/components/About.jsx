import { motion } from "framer-motion";
import { fadeUp, stagger, viewportOnce } from "../lib/motion";
import CircuitDivider from "./CircuitDivider";

const spec = [
  ["Experience", "3+ years"],
  ["Students trained", "300+"],
  ["Format", "1:1 live, online"],
  ["Levels", "Beginner → Advanced"],
  ["Method", "Project-based learning"],
  ["Coverage", "Multiple countries"],
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-28">
      <CircuitDivider label="// the trainer" />

      <motion.div
        variants={stagger()}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-start"
      >
        <div>
          <motion.h2
            variants={fadeUp}
            className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl"
          >
            Taught by someone who's done this 300+ times.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-5 max-w-lg text-base leading-relaxed text-mute">
            Three-plus years teaching coding and robotics to kids online, one to one,
            with students trained across multiple countries. Every class is built
            around the student — their age, their pace, their interests — not a
            fixed script.
          </motion.p>
        </div>

        <motion.dl
          variants={fadeUp}
          className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-copper/20 bg-copper/10 sm:grid-cols-2"
        >
          {spec.map(([label, value]) => (
            <div key={label} className="bg-surface px-5 py-4">
              <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-mute">{label}</dt>
              <dd className="mt-1.5 font-display text-lg font-semibold text-ink">{value}</dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  );
}

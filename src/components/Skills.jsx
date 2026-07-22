import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "../lib/motion";
import CircuitDivider from "./CircuitDivider";

const skills = [
  "Logical thinking",
  "Problem-solving",
  "Creativity",
  "Computational thinking",
  "Programming fluency",
  "Project-building confidence",
];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-28">
      <CircuitDivider label="// skills built alongside the code" />

      <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce} className="mt-10">
        <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
          The code is the medium. These are what stick.
        </h2>
      </motion.div>

      <motion.ul
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }}
        className="mt-10 grid gap-x-8 gap-y-5 sm:grid-cols-2"
      >
        {skills.map((skill) => (
          <motion.li
            key={skill}
            variants={{
              hidden: { opacity: 0.3, x: -8 },
              show: { opacity: 1, x: 0, transition: { duration: 0.4 } },
            }}
            className="flex items-center gap-3.5 border-b border-copper/15 pb-4"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-signal shadow-glow" />
            <span className="font-display text-lg text-ink">{skill}</span>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}

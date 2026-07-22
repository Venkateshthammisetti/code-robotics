import { motion } from "framer-motion";
import { fadeUp, stagger, viewportOnce } from "../lib/motion";
import { IconGame, IconPhone, IconWindow, IconGlobeWeb, IconBotArm, IconChip, IconBolt, IconSpark } from "../icons";
import CircuitDivider from "./CircuitDivider";

const creations = [
  { icon: IconGame, label: "Games" },
  { icon: IconPhone, label: "Mobile apps" },
  { icon: IconWindow, label: "GUI applications" },
  { icon: IconGlobeWeb, label: "Web applications" },
  { icon: IconBotArm, label: "Robotics projects" },
  { icon: IconChip, label: "Arduino projects" },
  { icon: IconBolt, label: "Electronics projects" },
  { icon: IconSpark, label: "Creative coding" },
];

export default function Creations() {
  return (
    <section id="build" className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-28">
      <CircuitDivider label="// what they build" />

      <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce} className="mt-10">
        <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
          Real things, not just exercises.
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-mute">
          Every course is project-based — students finish each stage with
          something they made, not just a grade.
        </p>
      </motion.div>

      <motion.div
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
      >
        {creations.map((c) => (
          <motion.div
            key={c.label}
            variants={fadeUp}
            whileHover={{ y: -4 }}
            className="group rounded-xl border border-copper/20 bg-surface px-5 py-6 transition-colors hover:border-signal/40"
          >
            <c.icon className="h-7 w-7 text-copper transition-colors group-hover:text-signal" />
            <p className="mt-4 font-display text-sm font-semibold text-ink">{c.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

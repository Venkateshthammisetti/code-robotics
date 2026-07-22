import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "../lib/motion";
import { IconGlobeWeb } from "../icons";

export default function Anywhere() {
  return (
    <section className="border-y border-copper/15 bg-surface/40">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-16 sm:flex-row sm:items-center sm:justify-between sm:px-8"
      >
        <div className="flex items-center gap-4">
          <IconGlobeWeb className="h-10 w-10 shrink-0 text-signal" />
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
              Learn from anywhere in the world.
            </h2>
            <p className="mt-2 max-w-xl text-mute">
              Classes are shaped around your child's age, experience, and skill
              level — not a fixed curriculum. Every student starts where they are.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

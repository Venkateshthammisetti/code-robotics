import { motion } from "framer-motion";
import { fadeUp, stagger, viewportOnce } from "../lib/motion";
import { IconChip, IconBolt } from "../icons";
import CircuitDivider from "./CircuitDivider";

const tracks = [
  {
    icon: IconChip,
    title: "Coding & Programming",
    items: ["Python", "Java", "JavaScript", "Scratch", "Pygame", "3D design (Tinkercad)", "MIT App Inventor"],
  },
  {
    icon: IconBolt,
    title: "Robotics & Technology",
    items: ["Arduino programming", "Robotics", "Basic electronics"],
  },
];

export default function Courses() {
  return (
    <section id="courses" className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-28">
      <CircuitDivider label="// courses" />

      <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce} className="mt-10">
        <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
          Pick a starting point. Grow into the rest.
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-mute">
          Every track is taught at the student's pace, from total beginner to
          building original projects.
        </p>
      </motion.div>

      <motion.div
        variants={stagger(0.15)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mt-12 grid gap-6 md:grid-cols-2"
      >
        {tracks.map((track) => (
          <motion.div
            key={track.title}
            variants={fadeUp}
            className="relative rounded-2xl border border-copper/20 bg-surface p-7"
          >
            <span className="absolute left-3 top-3 h-1.5 w-1.5 rounded-full bg-copper/50" />
            <span className="absolute right-3 top-3 h-1.5 w-1.5 rounded-full bg-copper/50" />
            <span className="absolute bottom-3 left-3 h-1.5 w-1.5 rounded-full bg-copper/50" />
            <span className="absolute bottom-3 right-3 h-1.5 w-1.5 rounded-full bg-copper/50" />

            <track.icon className="h-8 w-8 text-signal" />
            <h3 className="mt-4 font-display text-xl font-semibold text-ink">{track.title}</h3>

            <ul className="mt-5 flex flex-wrap gap-2">
              {track.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-copper/25 bg-surface2/60 px-3.5 py-1.5 font-mono text-xs text-ink/90"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

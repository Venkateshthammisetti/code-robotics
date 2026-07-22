import { motion, useReducedMotion } from "framer-motion";
import { IconArrowRight, IconWhatsapp } from "../icons";
import { WHATSAPP_URL } from "../lib/contact";
import BuildRobot from "./BuildRobot";

const stats = [
  { value: "3+", label: "years teaching" },
  { value: "300+", label: "students trained" },
  { value: "1:1", label: "live, online" },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.12, delayChildren: reduce ? 0 : 0.05 } },
  };
  const item = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-16 sm:pt-24">
      <div className="pcb-field pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-signal/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="font-mono text-xs uppercase tracking-[0.25em] text-signal"
          >
            {"// 1:1 online · coding & robotics for kids"}
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-5 font-display text-5xl font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl"
          >
            Code. Create.
            <br />
            <span className="text-copper">Innovate.</span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-lg text-lg leading-relaxed text-mute">
            Personalized live classes that take kids from their first line of code to
            real robots that move, blink, and respond — one to one, taught around
            their age, pace, and interests.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3.5 font-semibold text-bg shadow-glow transition-transform hover:scale-[1.03] active:scale-95"
            >
              <IconWhatsapp className="h-4 w-4" />
              Book a demo class
            </a>
            <a
              href="#build"
              className="inline-flex items-center gap-1.5 px-2 py-3.5 font-semibold text-ink transition-colors hover:text-signal"
            >
              See what students build
              <IconArrowRight className="h-4 w-4" />
            </a>
          </motion.div>

          <motion.dl variants={item} className="mt-12 flex flex-wrap gap-x-10 gap-y-4">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl font-semibold text-ink">{s.value}</dd>
                <dd className="font-mono text-[11px] uppercase tracking-[0.15em] text-mute">
                  {s.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          initial={reduce ? undefined : { opacity: 0, scale: 0.96 }}
          animate={reduce ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center lg:justify-end"
        >
          <BuildRobot />
        </motion.div>
      </div>
    </section>
  );
}

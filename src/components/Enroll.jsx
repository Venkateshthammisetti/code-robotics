import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "../lib/motion";
import { IconWhatsapp } from "../icons";
import { WHATSAPP_URL, WHATSAPP_DISPLAY } from "../lib/contact";
import CircuitDivider from "./CircuitDivider";

export default function Enroll() {
  return (
    <section id="enroll" className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-28">
      <CircuitDivider label="// book a demo" />

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="relative mt-10 overflow-hidden rounded-3xl border border-copper/25 bg-surface px-8 py-14 text-center sm:px-16"
      >
        <div className="pcb-field pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative">
          <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            Ready for a first lesson?
          </h2>
          <p className="mx-auto mt-4 max-w-md text-mute">
            Message on WhatsApp to set up a free demo class and find the right
            starting point.
          </p>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-signal px-7 py-4 font-semibold text-bg shadow-glow transition-transform hover:scale-[1.03] active:scale-95"
          >
            <IconWhatsapp className="h-5 w-5" />
            Chat on WhatsApp
          </a>

          <p className="mt-5 font-mono text-sm tracking-[0.1em] text-mute">{WHATSAPP_DISPLAY}</p>
        </div>
      </motion.div>
    </section>
  );
}

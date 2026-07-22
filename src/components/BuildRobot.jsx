import { motion, useReducedMotion } from "framer-motion";

// The page's one big orchestrated moment: a lesson "compiles" into a robot.
// Code lines reveal in sequence, then the robot assembles top to bottom,
// then its antenna LED settles into a slow idle blink.

const codeLines = [
  { kw: "def", rest: [" first_lesson", "():"] },
  { indent: true, call: "learn", arg: '"python"' },
  { indent: true, call: "learn", arg: '"arduino"' },
  { indent: true, call: "build", arg: '"robot"' },
  { indent: true, kw: "return", arg: '"created!"' },
];

const lineVariants = {
  hidden: { opacity: 0, x: -8 },
  show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

const partVariants = {
  hidden: { opacity: 0, scale: 0.6, y: -6 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 18 } },
};

export default function BuildRobot() {
  const reduce = useReducedMotion();
  const lineStagger = reduce ? 0 : 0.16;
  const linesDuration = reduce ? 0 : codeLines.length * lineStagger + 0.4;
  const promptDelay = linesDuration + (reduce ? 0 : 0.15);
  const robotDelay = promptDelay + (reduce ? 0 : 0.5);
  const robotStagger = reduce ? 0 : 0.14;

  return (
    <div className="w-full max-w-md rounded-2xl border border-copper/25 bg-surface/80 shadow-2xl shadow-black/40 backdrop-blur">
      {/* editor chrome */}
      <div className="flex items-center gap-2 rounded-t-2xl border-b border-copper/15 bg-surface2/60 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-copper/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-signal/70" />
        <span className="ml-3 font-mono text-xs text-mute">build_robot.py</span>
      </div>

      <div className="grid gap-6 p-6 sm:grid-cols-[1fr_auto] sm:items-center">
        {/* code */}
        <motion.div
          className="font-mono text-[13px] leading-relaxed sm:text-sm"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: lineStagger } } }}
        >
          {codeLines.map((line, i) => (
            <motion.div key={i} variants={reduce ? undefined : lineVariants} className={line.indent ? "pl-4" : ""}>
              {line.kw && <span className="text-copper">{line.kw}</span>}
              {line.rest && (
                <>
                  <span className="text-ink">{line.rest[0]}</span>
                  <span className="text-mute">{line.rest[1]}</span>
                </>
              )}
              {line.call && (
                <>
                  <span className="text-ink">{line.call}</span>
                  <span className="text-mute">(</span>
                  <span className="text-signal">{line.arg}</span>
                  <span className="text-mute">)</span>
                </>
              )}
              {!line.rest && line.kw && (
                <>
                  {" "}
                  <span className="text-signal">{line.arg}</span>
                </>
              )}
            </motion.div>
          ))}
          <motion.div
            className="mt-2 text-amber"
            initial={reduce ? undefined : { opacity: 0 }}
            whileInView={reduce ? undefined : { opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: promptDelay, duration: 0.3 }}
          >
            &gt;&gt;&gt; run(first_lesson())
          </motion.div>
        </motion.div>

        {/* assembling robot */}
        <motion.svg
          viewBox="0 0 160 170"
          className="mx-auto h-40 w-auto text-copper sm:h-44"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          variants={{ hidden: {}, show: { transition: { delayChildren: robotDelay, staggerChildren: robotStagger } } }}
        >
          {/* antenna + LED */}
          <motion.g variants={reduce ? undefined : partVariants}>
            <line x1="80" y1="10" x2="80" y2="26" stroke="currentColor" strokeWidth="2" />
            <circle cx="80" cy="9" r="4.5" fill="currentColor" className="text-signal animate-blink" />
          </motion.g>

          {/* head */}
          <motion.g variants={reduce ? undefined : partVariants}>
            <rect x="56" y="26" width="48" height="34" rx="9" fill="#1C4038" stroke="currentColor" strokeWidth="2" />
            <circle cx="70" cy="44" r="2.6" fill="currentColor" className="text-signal" />
            <circle cx="90" cy="44" r="2.6" fill="currentColor" className="text-signal" />
          </motion.g>

          {/* neck */}
          <motion.g variants={reduce ? undefined : partVariants}>
            <line x1="80" y1="60" x2="80" y2="68" stroke="currentColor" strokeWidth="2" />
          </motion.g>

          {/* body */}
          <motion.g variants={reduce ? undefined : partVariants}>
            <rect x="46" y="68" width="68" height="56" rx="11" fill="#1C4038" stroke="currentColor" strokeWidth="2" />
            <rect x="66" y="84" width="28" height="17" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-signal/70" />
          </motion.g>

          {/* arms */}
          <motion.g variants={reduce ? undefined : partVariants}>
            <path d="M46 80 Q28 90 28 110" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <circle cx="28" cy="112" r="5.5" fill="#1C4038" stroke="currentColor" strokeWidth="2" />
            <path d="M114 80 Q132 90 132 110" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <circle cx="132" cy="112" r="5.5" fill="#1C4038" stroke="currentColor" strokeWidth="2" />
          </motion.g>

          {/* wheels */}
          <motion.g variants={reduce ? undefined : partVariants}>
            <line x1="62" y1="124" x2="62" y2="136" stroke="currentColor" strokeWidth="2" />
            <line x1="98" y1="124" x2="98" y2="136" stroke="currentColor" strokeWidth="2" />
            <circle cx="62" cy="150" r="15" fill="#15332B" stroke="currentColor" strokeWidth="2" />
            <circle cx="98" cy="150" r="15" fill="#15332B" stroke="currentColor" strokeWidth="2" />
            <circle cx="62" cy="150" r="4" fill="currentColor" className="text-amber" />
            <circle cx="98" cy="150" r="4" fill="currentColor" className="text-amber" />
          </motion.g>
        </motion.svg>
      </div>

      <p className="border-t border-copper/15 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.15em] text-mute">
        compiling curiosity into creations
      </p>
    </div>
  );
}

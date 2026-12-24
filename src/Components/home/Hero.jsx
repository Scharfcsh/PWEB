import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { personal, stats, amsLabs } from "../../constants/data";
import { Icons } from "../icons";
import { StatusDot } from "../ui";

const ROLES = ["scalable backends", "real-time systems", "polished interfaces", "production software"];
const EASE = [0.22, 1, 0.36, 1];

// Letters rise into place from behind a clipping mask.
const AnimatedLine = ({ text, delay = 0 }) => (
  <span className="block overflow-hidden pb-[0.08em]" aria-hidden="true">
    {text.split("").map((char, i) => (
      <motion.span
        key={i}
        className="inline-block"
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay: delay + i * 0.035, ease: EASE }}
      >
        {char}
      </motion.span>
    ))}
  </span>
);

const RotatingRole = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % ROLES.length), 2600);
    return () => clearInterval(timer);
  }, []);

  return (
    <span className="relative inline-grid overflow-hidden align-bottom">
      {/* Widest word reserves the space so the line never reflows. */}
      {ROLES.map((role) => (
        <span key={role} className="invisible col-start-1 row-start-1" aria-hidden="true">
          {role}
        </span>
      ))}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={ROLES[index]}
          className="col-start-1 row-start-1 font-serif italic text-emerald-300"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          {ROLES[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

const Counter = ({ value, suffix }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / 1600, 1);
      setCount(Math.round(value * (1 - Math.pow(1 - t, 4))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: EASE },
});

const Hero = () => {
  const [first, ...rest] = personal.name.split(" ");

  return (
    <section id="top" data-stage="0" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 pb-16 pt-32 sm:pt-36">
        <motion.div {...fadeUp(0.1)} className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/20 bg-emerald-500/[0.07] px-3.5 py-1.5 text-xs font-medium text-emerald-300">
            <StatusDot />
            Available for new projects
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">
            {personal.role} · India
          </span>
        </motion.div>

        <h1 className="mt-8 text-[clamp(3.6rem,12.5vw,10rem)] font-semibold leading-[0.86] tracking-[-0.055em] text-white">
          <span className="sr-only">{personal.name}</span>
          <AnimatedLine text={first} delay={0.2} />
          <AnimatedLine text={rest.join(" ")} delay={0.4} />
        </h1>

        <motion.p
          {...fadeUp(0.9)}
          className="mt-8 max-w-2xl text-[clamp(1.35rem,2.6vw,2rem)] font-medium leading-snug tracking-tight text-neutral-200"
        >
          Engineer &amp; founder building <RotatingRole />
        </motion.p>

        <motion.p {...fadeUp(1.05)} className="mt-5 max-w-xl text-base leading-relaxed text-neutral-400 sm:text-lg">
          I take products from system design to production — and I maintain what I ship. Currently running{" "}
          <a
            href={amsLabs.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-200 underline decoration-neutral-600 underline-offset-4 transition-colors hover:text-white hover:decoration-emerald-400"
          >
            {amsLabs.name}
          </a>
          .
        </motion.p>

        <motion.div {...fadeUp(1.2)} className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-neutral-950 transition-colors hover:bg-emerald-200"
          >
            See selected work
            <span className="transition-transform duration-300 group-hover:translate-y-0.5">{Icons.arrowDown}</span>
          </a>
          <a
            href="#contact"
            className="inline-flex h-12 items-center rounded-full border border-white/15 px-6 text-sm font-medium text-neutral-200 transition-colors hover:border-white/30 hover:bg-white/[0.04] hover:text-white"
          >
            Get in touch
          </a>
          <a
            href={personal.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-12 items-center gap-1.5 px-3 text-sm text-neutral-400 transition-colors hover:text-white"
          >
            Résumé
            <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
              {Icons.arrow}
            </span>
          </a>
        </motion.div>

        <motion.dl
          {...fadeUp(1.35)}
          className="mt-16 grid max-w-xl grid-cols-3 gap-6 border-t border-white/10 pt-8"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500">
                {stat.label}
              </dt>
              <dd className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>

      <div className="absolute inset-x-0 bottom-8 hidden justify-center sm:flex">
        <motion.a
          href="#about"
          {...fadeUp(1.6)}
          className="flex flex-col items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-neutral-500 transition-colors hover:text-neutral-300"
          aria-label="Scroll to about"
        >
          Scroll
          <span className="relative h-10 w-px overflow-hidden bg-white/10">
            <span className="absolute inset-0 animate-scroll-hint bg-emerald-400" />
          </span>
        </motion.a>
      </div>
    </section>
  );
};

export default Hero;

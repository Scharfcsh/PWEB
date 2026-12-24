import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { about, amsLabs } from "../../constants/data";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import SectionIntro from "./SectionIntro";
import Reveal from "./Reveal";

const FACTS = [
  { label: "Role", value: "Full-stack engineer" },
  { label: "Studio", value: `Founder, ${amsLabs.name}` },
  { label: "Based", value: "India · IST" },
  { label: "Focus", value: "TypeScript · Node · Postgres · Real-time" },
  { label: "Status", value: "Open to freelance & full-time" },
];

const Word = ({ children, progress, range }) => {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.24em] inline-block">
      {children}
    </motion.span>
  );
};

// Words light up one by one as the paragraph scrolls through the viewport.
const ScrollText = ({ text, className }) => {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });

  if (reduced) {
    return (
      <p ref={ref} className={className}>
        {text}
      </p>
    );
  }

  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {word}
        </Word>
      ))}
    </p>
  );
};

const About = () => (
  <section id="about" data-stage="1" className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-6 py-32 sm:py-44">
    <SectionIntro index="01" label="About" />
    <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-24">
      <ScrollText
        text={about.join(" ")}
        className="text-[clamp(1.6rem,3.3vw,2.7rem)] font-medium leading-[1.22] tracking-[-0.025em] text-white"
      />
      <Reveal as="dl" delay={0.1} className="self-end divide-y divide-white/[0.08] border-y border-white/[0.08]">
        {FACTS.map((fact) => (
          <div key={fact.label} className="flex items-baseline justify-between gap-6 py-4">
            <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500">{fact.label}</dt>
            <dd className="text-right text-sm text-neutral-200">{fact.value}</dd>
          </div>
        ))}
      </Reveal>
    </div>
  </section>
);

export default About;

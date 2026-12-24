import { techStack } from "../../constants/data";

// Endless ticker of the stack. The list is duplicated so translating it by
// -50% loops seamlessly; screen readers get a single plain list instead.
const Row = ({ items, reverse = false }) => (
  <div className="mask-fade-x flex overflow-hidden" aria-hidden="true">
    <ul
      className={`flex shrink-0 items-center group-hover:[animation-play-state:paused] ${
        reverse ? "animate-marquee-reverse" : "animate-marquee"
      }`}
    >
      {[...items, ...items].map((tech, i) => (
        <li
          key={`${tech}-${i}`}
          className="flex items-center whitespace-nowrap text-[clamp(1.5rem,3.2vw,2.5rem)] font-medium tracking-tight text-neutral-600 transition-colors duration-300 hover:text-white"
        >
          <span className="px-6 sm:px-8">{tech}</span>
          <span className="text-base text-emerald-400/50">✦</span>
        </li>
      ))}
    </ul>
  </div>
);

const TechMarquee = () => {
  const half = Math.ceil(techStack.length / 2);
  return (
    <section aria-label="Tech stack" className="group relative z-10 space-y-3 border-y border-white/[0.06] bg-ink/60 py-8 backdrop-blur-[2px]">
      <ul className="sr-only">
        {techStack.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>
      <Row items={techStack.slice(0, half)} />
      <Row items={techStack.slice(half)} reverse />
    </section>
  );
};

export default TechMarquee;

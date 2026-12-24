import { professionalWork } from "../../constants/data";
import { spotlightHandler } from "../../lib/spotlight";
import { Icons } from "../icons";
import SectionIntro from "./SectionIntro";
import Reveal from "./Reveal";

const hostname = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
};

const WorkCard = ({ project, index, featured }) => {
  const href = project.link || project.github;
  const number = String(index + 1).padStart(2, "0");

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onPointerMove={spotlightHandler}
      className={`spotlight group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-neutral-950/75 p-6 transition-colors duration-300 hover:border-white/[0.14] sm:p-8 ${
        featured ? "min-h-[22rem]" : "min-h-[17rem]"
      }`}
    >
      {/* Oversized outlined index as a quiet backdrop */}
      {featured && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -right-2 select-none text-[11rem] font-semibold leading-none tracking-tighter text-transparent opacity-40 transition-opacity duration-500 [-webkit-text-stroke:1px_rgba(255,255,255,0.12)] group-hover:opacity-80"
        >
          {number}
        </span>
      )}

      <div className="flex items-center justify-between gap-4">
        <span className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500">
          {number}
          {project.link && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/[0.08] px-2 py-0.5 text-[10px] tracking-[0.12em] text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              Live
            </span>
          )}
        </span>
        <span className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-neutral-400 transition-all duration-500 group-hover:rotate-45 group-hover:border-emerald-400/50 group-hover:bg-emerald-400 group-hover:text-neutral-950">
          {Icons.arrowUpRight}
        </span>
      </div>

      <div className="relative mt-auto pt-10">
        <h3
          className={`font-semibold tracking-[-0.03em] text-white ${
            featured ? "text-3xl sm:text-4xl" : "text-2xl"
          }`}
        >
          {project.name}
        </h3>
        {project.link && (
          <p className="mt-1 font-mono text-xs text-neutral-500">{hostname(project.link)}</p>
        )}
        <p className={`mt-4 leading-relaxed text-neutral-400 ${featured ? "max-w-md" : "text-sm"}`}>
          {project.description}
        </p>
        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] text-neutral-400"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </a>
  );
};

// Bento grid: highlighted projects take half a row, the rest a third.
const Work = () => (
  <section id="work" data-stage="2" className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-6 pb-32 sm:pb-44">
    <SectionIntro
      index="03"
      label="Selected work"
      title="Production systems,"
      accent="real users."
      description="Products and platforms running in production — built, shipped and maintained end to end."
    />
    <div className="grid gap-4 md:grid-cols-6">
      {professionalWork.map((project, i) => (
        <Reveal
          key={project.name}
          delay={(i % 3) * 0.08}
          className={project.highlight ? "md:col-span-3" : "md:col-span-2"}
        >
          <WorkCard project={project} index={i} featured={project.highlight} />
        </Reveal>
      ))}
    </div>
  </section>
);

export default Work;

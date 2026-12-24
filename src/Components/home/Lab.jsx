import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { webProjects, projects } from "../../constants/data";
import { Icons } from "../icons";
import SectionIntro from "./SectionIntro";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "products", label: "Products & web" },
  { id: "engineering", label: "Engineering" },
];

const ITEMS = [
  ...webProjects.map((project) => ({ ...project, kind: "products" })),
  ...projects.map((project) => ({ ...project, kind: "engineering" })),
];

const Lab = () => {
  const [filter, setFilter] = useState("all");
  const visible = ITEMS.filter((item) => filter === "all" || item.kind === filter);

  return (
    <section id="lab" className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-6 pb-32 sm:pb-44">
      <SectionIntro
        index="04"
        label="Lab"
        title="Side projects &"
        accent="experiments."
        description="Open-source tools, real-time experiments and the occasional landing page."
      />

      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-1 rounded-full border border-white/[0.08] bg-neutral-950/60 p-1 sm:w-fit">
        {FILTERS.map((option) => {
          const active = filter === option.id;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(option.id)}
              className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                active ? "text-neutral-950" : "text-neutral-400 hover:text-white"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="lab-filter"
                  className="absolute inset-0 rounded-full bg-white"
                  transition={{ type: "spring", bounce: 0.18, duration: 0.5 }}
                />
              )}
              <span className="relative">{option.label}</span>
            </button>
          );
        })}
      </div>

      <ul className="border-t border-white/[0.08]">
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map((item, i) => (
            <motion.li
              key={item.name}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <a
                href={item.link || item.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative grid grid-cols-[2.25rem_minmax(0,1fr)_auto] items-center gap-4 border-b border-white/[0.08] py-6 transition-colors hover:bg-white/[0.02] sm:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1.4fr)_auto] sm:gap-6 sm:px-2"
              >
                <span className="font-mono text-xs text-neutral-600 transition-colors group-hover:text-emerald-400">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className="block text-lg font-medium tracking-tight text-neutral-200 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white sm:text-xl">
                    {item.name}
                  </span>
                  <span className="mt-1 block text-sm text-neutral-500 sm:hidden">{item.description}</span>
                  <span className="mt-2 flex flex-wrap gap-x-3 font-mono text-[11px] text-neutral-600 lg:hidden">
                    {item.tech.slice(0, 3).join(" · ")}
                  </span>
                </span>
                <span className="hidden text-sm leading-relaxed text-neutral-500 sm:block">
                  {item.description}
                  <span className="mt-2 hidden font-mono text-[11px] text-neutral-600 lg:block">
                    {item.tech.join(" · ")}
                  </span>
                </span>
                <span className="flex items-center gap-2 text-neutral-500">
                  {item.github && !item.link && <span className="hidden sm:inline">{Icons.github}</span>}
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-white/10 transition-all duration-500 group-hover:rotate-45 group-hover:border-emerald-400/50 group-hover:text-emerald-300">
                    {Icons.arrowUpRight}
                  </span>
                </span>
              </a>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </section>
  );
};

export default Lab;

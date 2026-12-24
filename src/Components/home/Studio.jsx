import { amsLabs } from "../../constants/data";
import { spotlightHandler } from "../../lib/spotlight";
import { Icons } from "../icons";
import Reveal from "./Reveal";

const Studio = () => (
  <section id="studio" className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-6 pb-32 sm:pb-44">
    <Reveal>
      <div
        onPointerMove={spotlightHandler}
        className="spotlight overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-neutral-900/80 via-neutral-950/90 to-ink/90"
      >
        {/* Slow-drifting glow in the corner */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-emerald-500/20 blur-[100px]"
        />
        <div className="relative grid gap-12 p-8 sm:p-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:p-16">
          <div className="flex flex-col">
            <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-500">
              <span className="text-emerald-400">02</span>
              <span className="h-px w-8 bg-neutral-700" aria-hidden="true" />
              Studio
              <span className="ml-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[10px] tracking-[0.12em] text-emerald-300">
                Active
              </span>
            </p>
            <h2 className="mt-8 text-[clamp(3rem,7vw,5.5rem)] font-semibold leading-[0.9] tracking-[-0.05em] text-white">
              {amsLabs.name}
            </h2>
            <p className="mt-4 font-serif text-2xl italic text-emerald-300 sm:text-3xl">{amsLabs.tagline}</p>
            <p className="mt-6 max-w-md leading-relaxed text-neutral-400">{amsLabs.description}</p>
            <a
              href={amsLabs.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex h-12 w-fit items-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-neutral-950 transition-colors hover:bg-emerald-200"
            >
              Visit amslabs.in
              <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                {Icons.arrow}
              </span>
            </a>
          </div>

          <ol className="self-end">
            {amsLabs.highlights.map((highlight, i) => (
              <li
                key={highlight}
                className="group/item flex gap-6 border-t border-white/[0.08] py-6 last:border-b"
              >
                <span className="font-mono text-xs text-emerald-400/80">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg leading-snug text-neutral-200 transition-transform duration-300 group-hover/item:translate-x-1">
                  {highlight}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Reveal>
  </section>
);

export default Studio;

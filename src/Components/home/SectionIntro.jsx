import Reveal from "./Reveal";

// Numbered eyebrow + display heading that opens each home-page section. The
// `accent` words are set in the italic serif.
const SectionIntro = ({ index, label, title, accent, description, className = "" }) => (
  <Reveal className={`mb-14 sm:mb-20 ${className}`}>
    <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-500">
      <span className="text-emerald-400">{index}</span>
      <span className="h-px w-8 bg-neutral-700" aria-hidden="true" />
      {label}
    </p>
    {title && (
      <h2 className="mt-6 max-w-4xl text-[clamp(2.25rem,5.6vw,4.75rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-white">
        {title}{" "}
        {accent && <span className="font-serif font-normal italic tracking-[-0.02em] text-emerald-300">{accent}</span>}
      </h2>
    )}
    {description && <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-400">{description}</p>}
  </Reveal>
);

export default SectionIntro;

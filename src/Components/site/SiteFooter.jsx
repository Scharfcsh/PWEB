import { personal } from "../../constants/data";
import { useCommandPalette } from "../../hooks/useCommandPalette";
import { useLocalTime } from "../../hooks/useLocalTime";
import { scrollToTarget } from "../../lib/smoothScroll";
import { Icons } from "../icons";

const SiteFooter = () => {
  const palette = useCommandPalette();
  const time = useLocalTime(personal.timeZone);

  return (
    <footer className="relative z-10 border-t border-white/[0.06]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-neutral-500 md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {personal.name}. Built with React, Three.js &amp; Motion.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-xs">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            India · {time || "--:--"} IST
          </span>
          <button type="button" onClick={palette.open} className="transition-colors hover:text-neutral-200">
            Quick menu ⌘K
          </button>
          <button
            type="button"
            onClick={() => scrollToTarget(0)}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-neutral-200"
          >
            Back to top <span className="rotate-180">{Icons.arrowDown}</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;

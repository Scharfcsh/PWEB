import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { homeSections } from "../../constants/site";
import { useCommandPalette } from "../../hooks/useCommandPalette";
import { Icons } from "../icons";
import { StatusDot } from "../ui";
import SectionLink from "./SectionLink";

// Floating pill navigation shared by every page. Transparent over the hero,
// frosted once the page scrolls.
const SiteNav = () => {
  const palette = useCommandPalette();
  const [scrolled, setScrolled] = useState(false);
  const [shortcut, setShortcut] = useState("⌘K");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!/Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent)) setShortcut("Ctrl K");
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-4 sm:pt-4">
      <nav
        aria-label="Primary"
        className={`flex w-full max-w-5xl items-center justify-between gap-3 rounded-full border py-1.5 pl-2 pr-1.5 transition-all duration-500 ${
          scrolled
            ? "border-white/10 bg-neutral-950/70 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.6)] backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <Link to="/" className="group flex items-center gap-2.5 rounded-full py-1 pl-1 pr-3" aria-label="Aman Adhikari — home">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-[11px] font-semibold tracking-tight text-neutral-950 transition-transform duration-500 group-hover:rotate-[360deg]">
            AA
          </span>
          <span className="hidden text-sm font-medium tracking-tight text-neutral-100 sm:inline">Aman Adhikari</span>
          <span className="hidden lg:inline-flex">
            <StatusDot />
          </span>
        </Link>

        <ul className="hidden items-center gap-0.5 text-sm md:flex">
          {homeSections.map((section) => (
            <li key={section.id}>
              <SectionLink
                id={section.id}
                className="rounded-full px-3.5 py-2 text-neutral-400 transition-colors hover:bg-white/[0.05] hover:text-white"
              >
                {section.label}
              </SectionLink>
            </li>
          ))}
          <li>
            <NavLink
              to="/blog"
              className={({ isActive }) =>
                `rounded-full px-3.5 py-2 transition-colors hover:bg-white/[0.05] hover:text-white ${
                  isActive ? "text-white" : "text-neutral-400"
                }`
              }
            >
              Blog
            </NavLink>
          </li>
        </ul>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={palette.open}
            aria-label="Open command menu"
            className="flex h-9 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 text-xs text-neutral-400 transition-colors hover:border-white/20 hover:text-white"
          >
            {Icons.search}
            <kbd className="hidden font-mono text-[11px] sm:inline">{shortcut}</kbd>
            <span className="sm:hidden">Menu</span>
          </button>
          <SectionLink
            id="contact"
            className="hidden h-9 items-center rounded-full bg-white px-4 text-sm font-medium text-neutral-950 transition-colors hover:bg-emerald-200 sm:inline-flex"
          >
            Let&apos;s talk
          </SectionLink>
        </div>
      </nav>
    </header>
  );
};

export default SiteNav;

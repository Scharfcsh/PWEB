import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLocation, useNavigate } from "react-router-dom";
import { CommandPaletteContext } from "../../hooks/useCommandPalette";
import { personal, professionalWork, webProjects, projects } from "../../constants/data";
import { homeSections } from "../../constants/site";
import { getAllPosts } from "../../lib/blog";
import { scrollToTarget } from "../../lib/smoothScroll";
import { Icons } from "../icons";

const GROUP_ORDER = ["Navigate", "Projects", "Writing", "Connect"];

function useCommands(close, notify) {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return useMemo(() => {
    const goToSection = (id) => {
      if (pathname === "/") scrollToTarget(document.getElementById(id));
      else navigate(`/#${id}`);
    };
    const openExternal = (url) => window.open(url, "_blank", "noopener,noreferrer");

    const commands = [
      { group: "Navigate", label: "Home", icon: Icons.hash, run: () => (pathname === "/" ? scrollToTarget(0) : navigate("/")) },
      ...homeSections.map((section) => ({
        group: "Navigate",
        label: section.label,
        icon: Icons.hash,
        run: () => goToSection(section.id),
      })),
      { group: "Navigate", label: "Blog", hint: "All posts", icon: Icons.document, run: () => navigate("/blog") },
      ...[...professionalWork, ...webProjects, ...projects]
        .filter((project) => project.link || project.github)
        .map((project) => ({
          group: "Projects",
          label: project.name,
          hint: project.tech.slice(0, 2).join(" · "),
          keywords: `${project.tech.join(" ")} ${project.description}`,
          icon: Icons.arrowUpRight,
          run: () => openExternal(project.link || project.github),
        })),
      ...getAllPosts().map((post) => ({
        group: "Writing",
        label: post.title,
        hint: `${post.readingTime} min read`,
        keywords: post.tags.join(" "),
        icon: Icons.document,
        run: () => navigate(post.url),
      })),
      {
        group: "Connect",
        label: "Copy email address",
        hint: personal.email,
        keywords: "mail contact",
        icon: Icons.copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(personal.email);
            notify("Email copied to clipboard");
          } catch {
            window.location.href = `mailto:${personal.email}`;
          }
        },
      },
      { group: "Connect", label: "GitHub", hint: "@Scharfcsh", icon: Icons.github, run: () => openExternal(personal.github) },
      { group: "Connect", label: "LinkedIn", icon: Icons.linkedin, run: () => openExternal(personal.linkedin) },
      { group: "Connect", label: "X / Twitter", icon: Icons.x, run: () => openExternal(personal.twitter) },
      { group: "Connect", label: "Résumé", keywords: "cv resume", icon: Icons.document, run: () => openExternal(personal.resume) },
    ];

    return commands.map((command, index) => ({
      ...command,
      id: `cmd-${index}`,
      run: () => {
        close();
        command.run();
      },
    }));
  }, [close, notify, navigate, pathname]);
}

function matches(command, query) {
  const haystack = `${command.label} ${command.group} ${command.hint || ""} ${command.keywords || ""}`.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term));
}

const Palette = ({ close, notify }) => {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listRef = useRef(null);
  const listId = useId();
  const commands = useCommands(close, notify);

  const results = useMemo(() => {
    const filtered = commands.filter((command) => matches(command, query));
    return GROUP_ORDER.flatMap((group) => filtered.filter((command) => command.group === group));
  }, [commands, query]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  // Return focus to whatever opened the menu.
  useEffect(() => {
    const previous = document.activeElement;
    return () => previous?.focus?.();
  }, []);

  const onKeyDown = (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      results[active]?.run();
    } else if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "Tab") {
      event.preventDefault();
    }
  };

  let lastGroup = null;

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[12vh]" data-lenis-prevent>
      <motion.div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={close}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Command menu"
        className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-neutral-950/90 shadow-[0_24px_80px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl"
        initial={{ opacity: 0, scale: 0.97, y: -8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: -4 }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 text-neutral-500">
          {Icons.search}
          <input
            autoFocus
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={results[active]?.id}
            aria-autocomplete="list"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Search sections, projects, posts…"
            className="h-14 flex-1 bg-transparent text-[15px] text-neutral-100 outline-none placeholder:text-neutral-500"
          />
          <kbd className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] text-neutral-500">esc</kbd>
        </div>

        <ul ref={listRef} id={listId} role="listbox" className="max-h-[min(60vh,440px)] overflow-y-auto p-2">
          {results.length === 0 && (
            <li className="px-3 py-10 text-center text-sm text-neutral-500">No results for “{query}”</li>
          )}
          {results.map((command, index) => {
            const header = command.group !== lastGroup ? command.group : null;
            lastGroup = command.group;
            const isActive = index === active;
            return [
              header && (
                <li
                  key={`group-${header}`}
                  role="presentation"
                  className="px-3 pb-1.5 pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-600"
                >
                  {header}
                </li>
              ),
              <li
                key={command.id}
                id={command.id}
                role="option"
                aria-selected={isActive}
                data-index={index}
                onMouseMove={() => setActive(index)}
                onClick={command.run}
                className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                  isActive ? "bg-white/[0.07] text-white" : "text-neutral-300"
                }`}
              >
                <span className={isActive ? "text-emerald-400" : "text-neutral-500"}>{command.icon}</span>
                <span className="flex-1 truncate">{command.label}</span>
                {command.hint && (
                  <span className="hidden truncate text-xs text-neutral-500 sm:block">{command.hint}</span>
                )}
              </li>,
            ];
          })}
        </ul>

        <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5 font-mono text-[10px] text-neutral-500">
          <span>↑↓ navigate · ↵ open</span>
          <span>{personal.name}</span>
        </div>
      </motion.div>
    </div>
  );
};

// ⌘K / Ctrl+K command menu, plus a small toast for confirmations. Wraps the app
// so the nav, footer and keyboard shortcut can all open it.
export const CommandPaletteProvider = ({ children }) => {
  const [isOpen, setOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const open = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);
  const notify = useCallback((message) => setToast({ message, id: Date.now() }), []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(timer);
  }, [toast]);

  const value = useMemo(() => ({ open, close, notify }), [open, close, notify]);

  return (
    <CommandPaletteContext.Provider value={value}>
      {children}
      <AnimatePresence>{isOpen && <Palette key="palette" close={close} notify={notify} />}</AnimatePresence>
      <AnimatePresence>
        {toast && (
          <div key={toast.id} className="pointer-events-none fixed inset-x-0 bottom-6 z-[80] flex justify-center">
            <motion.div
              role="status"
              className="rounded-full border border-emerald-500/30 bg-neutral-950/90 px-4 py-2 text-sm text-emerald-300 shadow-lg backdrop-blur"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
            >
              {toast.message}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </CommandPaletteContext.Provider>
  );
};

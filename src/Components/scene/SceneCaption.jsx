import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { STAGES, currentStage } from "./stage";

// Small "figure" label naming the shape the particle field is currently
// showing. Desktop only.
const SceneCaption = () => {
  const [stage, setStage] = useState(0);
  const [atBottom, setAtBottom] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setStage(currentStage());
      // Step aside for the footer.
      setAtBottom(window.scrollY + window.innerHeight > document.documentElement.scrollHeight - 160);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const { shape, theme } = STAGES[stage] || STAGES[0];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed bottom-6 right-6 z-20 hidden items-center gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 transition-opacity duration-500 lg:flex ${
        atBottom ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex gap-1">
        {STAGES.map((s, i) => (
          <span
            key={s.shape}
            className={`h-px w-5 transition-colors duration-500 ${i === stage ? "bg-emerald-400" : "bg-neutral-700"}`}
          />
        ))}
      </div>
      <div className="relative h-4 w-72 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={shape}
            className="absolute inset-0 whitespace-nowrap"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            Fig. 0{stage + 1} — {shape} <span className="text-neutral-700">/</span>{" "}
            <span className="text-neutral-300">{theme}</span>
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SceneCaption;

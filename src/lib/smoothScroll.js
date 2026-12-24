// Lets code outside the home page's Lenis instance (command palette, footer)
// scroll smoothly when Lenis is running and natively when it isn't.
let lenis = null;

export function setLenis(instance) {
  lenis = instance;
}

export function scrollToTarget(target) {
  if (lenis) {
    lenis.scrollTo(target, { offset: typeof target === "number" ? 0 : -88 });
    return;
  }
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  if (typeof target === "number") window.scrollTo({ top: target, behavior });
  else target?.scrollIntoView({ behavior, block: "start" });
}

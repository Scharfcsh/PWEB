import { useEffect } from "react";
import Lenis from "lenis";
import { setLenis } from "../lib/smoothScroll";

// Inertial smooth scrolling (Lenis) for the page that calls it. In-page anchor
// links glide to their target, leaving room for the fixed nav.
export function useSmoothScroll(enabled = true) {
  useEffect(() => {
    if (!enabled) return;
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      anchors: { offset: -88 },
    });
    setLenis(lenis);
    return () => {
      setLenis(null);
      lenis.destroy();
    };
  }, [enabled]);
}

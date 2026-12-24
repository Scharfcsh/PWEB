import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Client-side navigations keep the previous scroll position by default: reset
// it on page changes, or jump to the #section a link points at (e.g. /#work
// from a blog page).
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const frame = requestAnimationFrame(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;

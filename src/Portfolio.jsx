import { homeSeo } from "./lib/seo";
import { useSeo } from "./hooks/useSeo";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import SiteNav from "./Components/site/SiteNav";
import SiteFooter from "./Components/site/SiteFooter";
import SceneBackdrop from "./Components/scene/SceneBackdrop";
import SceneCaption from "./Components/scene/SceneCaption";
import Hero from "./Components/home/Hero";
import TechMarquee from "./Components/home/TechMarquee";
import About from "./Components/home/About";
import Studio from "./Components/home/Studio";
import Work from "./Components/home/Work";
import Lab from "./Components/home/Lab";
import Writing from "./Components/home/Writing";
import Contact from "./Components/home/Contact";

function Portfolio() {
  useSeo(homeSeo());
  const reducedMotion = usePrefersReducedMotion();
  useSmoothScroll(!reducedMotion);

  return (
    <div className="relative min-h-screen bg-ink text-neutral-100">
      <SceneBackdrop reducedMotion={reducedMotion} />
      <div className="grain" aria-hidden="true" />
      <SiteNav />
      <main className="relative">
        <Hero />
        <TechMarquee />
        <About />
        <Studio />
        <Work />
        <Lab />
        <Writing />
        <Contact />
      </main>
      <SiteFooter />
      <SceneCaption />
    </div>
  );
}

export default Portfolio;

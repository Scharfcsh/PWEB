import { Component, lazy, Suspense, useEffect, useState } from "react";

const ParticleScene = lazy(() => import("./ParticleScene"));

// Any WebGL failure just leaves the static glow in place.
class SceneErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

// Fixed background behind the home page: a soft glow straight away, then the
// three.js particle field fades in once the browser is idle.
const SceneBackdrop = ({ reducedMotion }) => {
  const [mounted, setMounted] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!supportsWebGL()) return;
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(() => setMounted(true), { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(() => setMounted(true), 200);
    return () => clearTimeout(id);
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute left-1/2 top-[38%] h-[70vw] w-[70vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/[0.08] blur-[120px] lg:left-[74%] lg:top-1/2 lg:h-[38vw] lg:w-[38vw]" />
      <div className="absolute -left-40 bottom-0 h-[40vw] w-[40vw] rounded-full bg-cyan-500/[0.04] blur-[140px]" />
      {mounted && (
        <SceneErrorBoundary>
          <Suspense fallback={null}>
            <div className={`absolute inset-0 transition-opacity duration-[1600ms] ${ready ? "opacity-100" : "opacity-0"}`}>
              <ParticleScene reducedMotion={reducedMotion} onReady={() => setReady(true)} />
            </div>
          </Suspense>
        </SceneErrorBoundary>
      )}
      {/* Darken the edges so copy stays readable over the particles */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(6,7,8,0.7)_100%)]" />
    </div>
  );
};

export default SceneBackdrop;

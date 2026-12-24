import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, MathUtils, Vector2, Vector3 } from "three";
import { galaxy, lattice, sphere, torusKnot } from "./shapes";
import { currentStage } from "./stage";

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uMorph;
  uniform vec3 uMouse;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform vec3 uColorA;
  uniform vec3 uColorB;

  attribute vec3 aShape1;
  attribute vec3 aShape2;
  attribute vec3 aShape3;
  attribute float aRandom;

  varying vec3 vColor;
  varying float vAlpha;

  // Per-particle staggered blend between two consecutive shapes.
  float blend(float stage) {
    return smoothstep(0.0, 1.0, clamp(uMorph - stage + (aRandom - 0.5) * 0.35, 0.0, 1.0));
  }

  void main() {
    vec3 p = position;
    p = mix(p, aShape1, blend(0.0));
    p = mix(p, aShape2, blend(1.0));
    p = mix(p, aShape3, blend(2.0));

    // Mid-transition the particles burst outwards, then settle into the next shape.
    float wave = sin(fract(uMorph) * 3.14159265);
    p += normalize(p + 1e-4) * wave * (0.25 + aRandom * 0.9);
    p += vec3(sin(aRandom * 41.0), cos(aRandom * 29.0), sin(aRandom * 17.0)) * wave * 0.3;

    // Slow breathing.
    p += 0.035 * vec3(
      sin(uTime * 0.8 + p.y * 2.6 + aRandom * 6.2831),
      cos(uTime * 0.7 + p.z * 2.6 + aRandom * 6.2831),
      sin(uTime * 0.9 + p.x * 2.6)
    );

    vec4 world = modelMatrix * vec4(p, 1.0);

    // Particles part around the cursor.
    vec2 away = world.xy - uMouse.xy;
    float force = smoothstep(1.1, 0.0, length(away));
    world.xy += normalize(away + 1e-4) * force * 0.6;

    vec4 view = viewMatrix * world;
    gl_Position = projectionMatrix * view;
    gl_PointSize = uSize * uPixelRatio * (0.55 + aRandom * 0.9) / -view.z;

    vec3 color = mix(uColorA, uColorB, smoothstep(-1.9, 1.9, p.y + p.x * 0.4));
    color = mix(color, vec3(1.0), step(0.982, aRandom) * 0.75);
    vColor = color;
    vAlpha = (0.3 + 0.7 * smoothstep(9.0, 4.5, -view.z)) + force * 0.9;
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float disc = pow(smoothstep(0.5, 0.0, d), 1.7);
    gl_FragColor = vec4(vColor, disc * vAlpha * uOpacity);
  }
`;

function Particles({ count, reducedMotion }) {
  const group = useRef(null);
  const pointer = useRef(null);
  const { camera, size, viewport, invalidate } = useThree();

  const geometry = useMemo(() => {
    const g = new BufferGeometry();
    g.setAttribute("position", new BufferAttribute(sphere(count), 3));
    g.setAttribute("aShape1", new BufferAttribute(torusKnot(count), 3));
    g.setAttribute("aShape2", new BufferAttribute(lattice(count), 3));
    g.setAttribute("aShape3", new BufferAttribute(galaxy(count), 3));
    const random = new Float32Array(count);
    for (let i = 0; i < count; i++) random[i] = Math.random();
    g.setAttribute("aRandom", new BufferAttribute(random, 1));
    return g;
  }, [count]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMorph: { value: 0 },
      uMouse: { value: new Vector3(99, 99, 0) },
      uSize: { value: 34 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 1.75) },
      uOpacity: { value: 0 },
      uColorA: { value: new Color("#34d399") },
      uColorB: { value: new Color("#22d3ee") },
    }),
    []
  );

  // The canvas ignores pointer events so the page stays clickable; track the
  // cursor on the window instead.
  useEffect(() => {
    const move = (e) => {
      pointer.current = new Vector2(
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1
      );
    };
    const leave = () => (pointer.current = null);
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
    };
  }, []);

  // With reduced motion the canvas only renders on demand: redraw when the
  // section (and so the shape) changes.
  useEffect(() => {
    if (!reducedMotion) return;
    window.addEventListener("scroll", invalidate, { passive: true });
    return () => window.removeEventListener("scroll", invalidate);
  }, [reducedMotion, invalidate]);

  const scratch = useMemo(() => ({ ray: new Vector3(), target: new Vector3() }), []);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const g = group.current;
    if (!g) return;
    // Reduced motion: jump straight to each target instead of easing.
    const ease = (current, target, lambda) =>
      reducedMotion ? target : MathUtils.damp(current, target, lambda, delta);

    const wide = size.width >= 1024;
    const pastHero = MathUtils.clamp(window.scrollY / size.height, 0, 1);

    uniforms.uTime.value = reducedMotion ? 0 : state.clock.elapsedTime;

    const stage = currentStage();
    uniforms.uMorph.value = ease(uniforms.uMorph.value, stage, 1.6);

    // Right of the headline on large screens, centred and dimmer behind the
    // copy on small ones. Fades back once the reader is past the hero.
    const targetX = wide ? viewport.width * 0.24 : 0;
    const targetY = wide ? 0 : viewport.height * 0.08;
    const targetScale = wide ? 1 : Math.min(1, viewport.width / 4.2);
    const targetOpacity = wide ? MathUtils.lerp(1, 0.45, pastHero) : MathUtils.lerp(0.6, 0.35, pastHero);

    g.position.x = ease(g.position.x, targetX, 3);
    g.position.y = ease(g.position.y, targetY, 3);
    g.scale.setScalar(ease(g.scale.x, targetScale, 3));
    uniforms.uOpacity.value = ease(uniforms.uOpacity.value, targetOpacity, 2.5);

    // Slow spin plus a gentle lean towards the cursor.
    const p = pointer.current;
    if (!reducedMotion) g.rotation.y += delta * 0.07;
    g.rotation.x = ease(g.rotation.x, p && !reducedMotion ? -p.y * 0.18 : 0, 2);
    g.rotation.z = ease(g.rotation.z, p && !reducedMotion ? p.x * 0.08 : 0, 2);

    // Project the cursor onto the z = 0 plane for the repel effect.
    const { ray, target } = scratch;
    if (p && !reducedMotion) {
      ray.set(p.x, p.y, 0.5).unproject(camera).sub(camera.position).normalize();
      target.copy(camera.position).addScaledVector(ray, -camera.position.z / ray.z);
    } else {
      target.set(99, 99, 0);
    }
    uniforms.uMouse.value.lerp(target, 1 - Math.exp(-10 * delta));
  });

  return (
    <group ref={group} position={[size.width >= 1024 ? viewport.width * 0.24 : 0, 0, 0]}>
      <points geometry={geometry} frustumCulled={false}>
        <shaderMaterial
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={AdditiveBlending}
        />
      </points>
    </group>
  );
}

// Fixed, full-screen WebGL background for the home page. Loaded lazily so
// three.js stays out of the main bundle.
const ParticleScene = ({ reducedMotion = false, onReady }) => {
  const count = useMemo(() => (window.innerWidth < 768 ? 5500 : 12000), []);

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      frameloop={reducedMotion ? "demand" : "always"}
      onCreated={() => onReady?.()}
      style={{ pointerEvents: "none" }}
    >
      <Particles count={count} reducedMotion={reducedMotion} />
    </Canvas>
  );
};

export default ParticleScene;

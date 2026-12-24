import { TorusKnotGeometry } from "three";

// Each generator returns `count` xyz positions (a Float32Array of count * 3).
// The particle field morphs between them, so every shape uses the same count.

// Evenly spread points over a sphere (golden-angle spiral), with a little depth.
export function sphere(count, radius = 1.75) {
  const out = new Float32Array(count * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const ring = Math.sqrt(1 - y * y);
    const theta = golden * i;
    const r = radius * (0.97 + Math.random() * 0.06);
    out[i * 3] = Math.cos(theta) * ring * r;
    out[i * 3 + 1] = y * r;
    out[i * 3 + 2] = Math.sin(theta) * ring * r;
  }
  return out;
}

// Random samples from a torus knot's surface.
export function torusKnot(count) {
  const geometry = new TorusKnotGeometry(1.1, 0.36, 640, 36, 2, 3);
  const src = geometry.attributes.position.array;
  const vertices = src.length / 3;
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const v = Math.floor(Math.random() * vertices) * 3;
    out[i * 3] = src[v] + (Math.random() - 0.5) * 0.04;
    out[i * 3 + 1] = src[v + 1] + (Math.random() - 0.5) * 0.04;
    out[i * 3 + 2] = src[v + 2] + (Math.random() - 0.5) * 0.04;
  }
  geometry.dispose();
  return out;
}

// Points along the edges of a 3D lattice — reads as structure / infrastructure.
export function lattice(count, size = 2.6, divisions = 5) {
  const out = new Float32Array(count * 3);
  const half = size / 2;
  const step = size / divisions;
  const node = () => -half + Math.floor(Math.random() * (divisions + 1)) * step;
  for (let i = 0; i < count; i++) {
    const axis = i % 3;
    const p = [node(), node(), node()];
    p[axis] = -half + Math.random() * size;
    out[i * 3] = p[0];
    out[i * 3 + 1] = p[1];
    out[i * 3 + 2] = p[2];
  }
  return out;
}

// A tilted three-armed spiral galaxy.
export function galaxy(count, radius = 2.7, arms = 3) {
  const out = new Float32Array(count * 3);
  const tilt = 0.55;
  const cos = Math.cos(tilt);
  const sin = Math.sin(tilt);
  const scatter = () => Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1);
  for (let i = 0; i < count; i++) {
    const r = Math.pow(Math.random(), 0.75) * radius;
    const angle = ((i % arms) / arms) * Math.PI * 2 + r * 1.7;
    const spread = 0.45 * (0.3 + r / radius);
    const x = Math.cos(angle) * r + scatter() * spread;
    const y = scatter() * spread * 0.45;
    const z = Math.sin(angle) * r + scatter() * spread;
    out[i * 3] = x;
    out[i * 3 + 1] = y * cos - z * sin;
    out[i * 3 + 2] = y * sin + z * cos;
  }
  return out;
}

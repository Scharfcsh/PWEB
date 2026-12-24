// The particle field shows one shape per stage. Sections opt in with
// `data-stage="n"`; the active stage is the last one whose top has crossed the
// middle of the viewport. Kept free of three.js so the main bundle can use it.
export const STAGES = [
  { shape: "Sphere", theme: "Idea" },
  { shape: "Torus knot", theme: "Systems" },
  { shape: "Lattice", theme: "Infrastructure" },
  { shape: "Galaxy", theme: "Reach" },
];

export function currentStage() {
  const line = window.innerHeight * 0.55;
  let stage = 0;
  document.querySelectorAll("[data-stage]").forEach((el) => {
    if (el.getBoundingClientRect().top <= line) stage = Number(el.dataset.stage);
  });
  return stage;
}

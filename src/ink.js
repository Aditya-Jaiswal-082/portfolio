// The ink spread used by the theme button and the role switch.
// The new screen is revealed through a growing blot with an uneven edge,
// a few splashes ahead of it, and a coral rim on the wet front.

import { flushSync } from "react-dom";

const POINTS = 64;
const FRAMES = 22;
const DURATION = 950;

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function makeEdge() {
  const waves = [3, 5, 8, 13].map((k, i) => ({
    k,
    phase: Math.random() * Math.PI * 2,
    drift: (Math.random() - 0.5) * 2,
    size: [0.42, 0.28, 0.2, 0.1][i],
  }));
  return (angle, t) =>
    waves.reduce((sum, w) => sum + w.size * Math.sin(angle * w.k + w.phase + w.drift * t), 0);
}

function blot(x, y, radius, rough, edge, t) {
  const p = Array.from({ length: POINTS }, (_, i) => {
    const angle = (i / POINTS) * Math.PI * 2;
    const r = Math.max(0, radius * (1 + rough * edge(angle, t)));
    return [x + Math.cos(angle) * r, y + Math.sin(angle) * r];
  });
  const mid = (a, b) => `${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}`;
  let d = `M${mid(p[POINTS - 1], p[0])}`;
  p.forEach((point, i) => {
    d += `Q${point[0].toFixed(1)} ${point[1].toFixed(1)} ${mid(point, p[(i + 1) % POINTS])}`;
  });
  return `${d}Z`;
}

const splash = (x, y, r) => {
  const s = Math.max(r, 0.01).toFixed(1);
  const w = (Math.max(r, 0.01) * 2).toFixed(1);
  return `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${s} ${s} 0 1 1 ${w} 0a${s} ${s} 0 1 1 -${w} 0Z`;
};

export function spreadInk(origin, update) {
  if (!document.startViewTransition || reduced()) {
    update();
    return;
  }

  const { x, y } = origin;
  const w = innerWidth;
  const h = innerHeight;
  const reach = Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) * 1.25;
  const edge = makeEdge();
  const drops = Array.from({ length: 9 }, () => {
    const angle = Math.random() * Math.PI * 2;
    const far = 0.18 + Math.random() * 0.5;
    return {
      x: x + Math.cos(angle) * reach * far,
      y: y + Math.sin(angle) * reach * far,
      far,
      size: 8 + Math.random() * 26,
    };
  });

  const front = [];
  const rim = [];
  for (let i = 0; i <= FRAMES; i++) {
    const t = i / FRAMES;
    const grown = t * t * (2.2 - 1.2 * t); // soaks in slowly, then runs
    const radius = reach * grown;
    const rough = 0.42 * (1 - t) + 0.1;
    const wet = Math.min(34, radius * 0.22) * (1 - t * 0.5);
    const body = blot(x, y, radius, rough, edge, t);
    const splashes = drops
      .map((d) => splash(d.x, d.y, d.size * Math.min(1, Math.max(0, (grown - d.far * 0.62) * 9))))
      .join("");
    front.push(`path("${body}${splashes}")`);
    rim.push(`path(evenodd, "${blot(x, y, radius + wet, rough, edge, t)}${body}")`);
  }

  const transition = document.startViewTransition(() => flushSync(update));
  transition.ready
    .then(() => {
      const play = (frames, name) =>
        document.documentElement.animate(
          { clipPath: frames },
          { duration: DURATION, fill: "both", pseudoElement: `::view-transition-new(${name})` }
        );
      play(front, "root");
      play(rim, "ink-rim");
    })
    .catch(() => {});
}

export const centerOf = (el) => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};

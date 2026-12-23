import { useEffect, useRef } from "react";
import { calm, pointerNow, whileSeen } from "../motion";

const POINTS = 26;
const TALL = 150;

// The top edge of a coloured section, as a liquid surface. It lies flat until
// something disturbs it: scrolling makes it surge over the section above, and
// a mouse or finger near it pulls it up.
export default function Tide() {
  const ref = useRef(null);
  useEffect(() => {
    if (calm()) return;
    const svg = ref.current;
    const path = svg.firstChild;
    const h = new Float32Array(POINTS);
    const v = new Float32Array(POINTS);
    let flat = true;
    return whileSeen(svg, (now, moved) => {
      const box = svg.getBoundingClientRect();
      const pointer = pointerNow();
      const push = Math.min(1, Math.abs(moved) / 40) * Math.min(1, innerWidth / 900 + 0.35);
      let most = 0;
      for (let i = 0; i < POINTS; i++) {
        const u = i / (POINTS - 1);
        const swell = Math.sin(u * 9 + now * 0.0017) + 0.6 * Math.sin(u * 21 - now * 0.0026);
        let want = push * 62 * Math.max(0, 0.45 + swell * 0.55);
        if (pointer) {
          const dx = (u * box.width - pointer.x) / 74;
          const up = box.bottom - pointer.y;
          if (up > -130 && up < 130) want += Math.exp(-dx * dx) * (1 - Math.abs(up) / 130) * 88;
        }
        const left = h[Math.max(0, i - 1)];
        const right = h[Math.min(POINTS - 1, i + 1)];
        v[i] = (v[i] + (want - h[i]) * 0.035 + (left + right - 2 * h[i]) * 0.16) * 0.9;
      }
      for (let i = 0; i < POINTS; i++) {
        h[i] += v[i];
        most = Math.max(most, Math.abs(h[i]), Math.abs(v[i]) * 4);
      }
      if (most < 0.3) {
        if (!flat) path.setAttribute("d", "");
        flat = true;
        return;
      }
      flat = false;
      const step = 1000 / (POINTS - 1);
      const y = (i) => (TALL - Math.max(0, Math.min(TALL - 6, h[Math.max(0, Math.min(POINTS - 1, i))]))).toFixed(1);
      let d = `M0 ${TALL + 2}V${y(0)}`;
      for (let i = 0; i < POINTS - 1; i++) {
        d += `Q${(i * step).toFixed(1)} ${y(i)} ${((i + 0.5) * step).toFixed(1)} ${((+y(i) + +y(i + 1)) / 2).toFixed(1)}`;
      }
      path.setAttribute("d", `${d}L1000 ${y(POINTS - 1)}V${TALL + 2}Z`);
    });
  }, []);
  return <svg ref={ref} className="tide" viewBox={`0 0 1000 ${TALL}`} preserveAspectRatio="none" aria-hidden="true"><path /></svg>;
}

import { useEffect, useRef } from "react";
import { SIZE } from "./Logo";
import { sampleLogo } from "../particles";
import { calm, whileSeen } from "../motion";
import { isTouch, tilt } from "../touch";

// A cloud that is dense in the middle and thins out towards its edge
const loose = () => {
  const a = Math.random() * Math.PI * 2;
  const r = Math.random() * 0.5;
  return { sx: Math.cos(a) * r, sy: Math.sin(a) * r };
};

// The logo once more at the end of the page. Its particles start as a loose
// cloud and come together as the page reaches the bottom. A finger or
// mouse sweeps them aside, and on a phone an unseen finger does it now and then.
export default function LogoField() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = calm();
    const parts = sampleLogo(innerWidth < 700 ? 1900 : 3600)
      .map(([hx, hy, colour]) => ({ hx, hy, colour: colour === 1 ? 1 : 0, ...loose(), late: Math.random(), x: null, y: 0, vx: 0, vy: 0 }))
      .sort((a, b) => a.colour - b.colour);
    let w = 0;
    let h = 0;
    let finger = null;
    const measure = () => {
      const ratio = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const touch = isTouch();
    let quiet = 0;
    const draw = (now = 0) => {
      const css = getComputedStyle(canvas);
      const paint = [css.color, css.borderTopColor];
      const box = canvas.getBoundingClientRect();
      const left = document.documentElement.scrollHeight - innerHeight - scrollY;
      // Whole once the canvas is well in view, or the page can't go further
      const seen = Math.max((innerHeight - box.top) / (h * 1.05), left < 60 ? 1.6 : 0);
      const k = Math.min(w / SIZE[0], (h * 0.94) / SIZE[1]);
      const dot = Math.max(1.6, Math.sqrt((SIZE[0] * SIZE[1] * k * k * 0.36) / parts.length) * 0.95);
      let hand = finger;
      if (hand) quiet = now + 2200;
      else if (touch && !still && seen > 1.1 && now > quiet) {
        const size = SIZE[0] * k;
        hand = { x: w / 2 + Math.sin(now * 0.0012) * size * 0.42, y: h / 2 + Math.sin(now * 0.0019) * h * 0.3 };
      }
      ctx.clearRect(0, 0, w, h);
      let current = -1;
      for (const p of parts) {
        const g = still ? 1 : Math.max(0, Math.min(1, (seen - 0.2 - p.late * 0.3) / 0.4));
        const e = g * g * (3 - 2 * g);
        const tx = tilt.x * w * 0.03 * (0.5 + p.late) + w / 2 + p.sx * w * 0.5 * (1 - e) + p.hx * SIZE[0] * k * e;
        const ty = h / 2 + p.sy * h * (1 - e) + p.hy * SIZE[1] * k * e;
        if (p.x === null || still) {
          p.x = tx;
          p.y = ty;
        } else {
          p.vx += (tx - p.x) * 0.05;
          p.vy += (ty - p.y) * 0.05;
          if (hand) {
            const dx = p.x - hand.x;
            const dy = p.y - hand.y;
            const d = Math.hypot(dx, dy) || 1;
            if (d < 80) {
              const f = (1 - d / 80) ** 2 * 7;
              p.vx += (dx / d) * f - (dy / d) * f * 0.5;
              p.vy += (dy / d) * f + (dx / d) * f * 0.5;
            }
          }
          p.vx *= 0.82;
          p.vy *= 0.82;
          p.x += p.vx;
          p.y += p.vy;
        }
        if (p.colour !== current) ctx.fillStyle = paint[(current = p.colour)];
        ctx.fillRect(p.x - dot / 2, p.y - dot / 2, dot, dot);
      }
    };
    const onMove = (e) => {
      const box = canvas.getBoundingClientRect();
      finger = { x: e.clientX - box.left, y: e.clientY - box.top };
    };
    const onEnd = () => (finger = null);
    measure();
    const sizes = new ResizeObserver(() => {
      measure();
      draw();
    });
    sizes.observe(canvas);
    // With motion off it is only drawn again when the colours change
    const themes = new MutationObserver(() => draw());
    themes.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    const stop = still ? () => {} : whileSeen(canvas, draw);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerdown", onMove);
    for (const end of ["pointerup", "pointercancel", "pointerleave"]) canvas.addEventListener(end, onEnd);
    return () => {
      stop();
      sizes.disconnect();
      themes.disconnect();
    };
  }, []);
  return <canvas ref={ref} className="logo-field" aria-hidden="true" />;
}

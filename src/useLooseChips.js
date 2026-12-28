import { useEffect } from "react";
import { calm, whileSeen } from "./motion";
import { buzz, isTouch, tilt } from "./touch";

// Makes a list of skills physical. They drop into place, slosh a little when
// the page scrolls, and can be picked up and thrown. Each one is on a spring
// back to its own spot, so the list always ends up readable. The element must
// contain [data-chip] items.
export function useLooseChips(ref, key) {
  useEffect(() => {
    if (calm()) return;
    const area = ref.current;
    const chips = [...area.querySelectorAll("[data-chip]")].map((el) => ({
      el, x: (Math.random() - 0.5) * 120, y: -120 - Math.random() * 260, r: (Math.random() - 0.5) * 70, vx: 0, vy: 0, vr: 0, w: 0, cx: 0, cy: 0, give: 0.6 + Math.random() * 0.8, still: false,
    }));
    let start = 0;
    // Fingers scroll faster and hide more, so phones get a stronger reaction
    const strong = isTouch() ? 2 : 1;
    let held = null;
    let threw = false;
    chips.forEach((c) => (c.el.style.opacity = 0));

    const place = () => {
      for (const c of chips) {
        c.w = c.el.offsetWidth;
        c.cx = c.el.offsetLeft + c.w / 2;
        c.cy = c.el.offsetTop + c.el.offsetHeight / 2;
      }
    };
    const shove = (from, reach, force) => {
      for (const c of chips) {
        if (c === from) continue;
        const dx = c.cx + c.x - from.cx - from.x;
        const dy = c.cy + c.y - from.cy - from.y;
        const d = Math.hypot(dx, dy) || 1;
        const f = Math.max(0, 1 - d / reach) * force;
        c.vx += (dx / d) * f;
        c.vy += (dy / d) * f;
        c.vr += (dx / d) * f * 0.35;
      }
    };

    const step = (now, moved) => {
      const top = area.getBoundingClientRect().top;
      if (!start && top < innerHeight * 0.8) start = now;
      if (!start) return;
      chips.forEach((c, i) => {
        if (now - start < i * 32) return;
        if (held?.chip === c) {
          c.vx = held.x - c.x;
          c.vy = held.y - c.y;
          c.x = held.x;
          c.y = held.y;
          c.r += (Math.max(-14, Math.min(14, c.vx * 1.4)) - c.r) * 0.2;
        } else {
          c.vy -= Math.max(-60, Math.min(60, moved)) * 0.035 * strong * c.give;
          c.vx += tilt.x * 0.7 * c.give;
          c.vy += tilt.y * 0.5 * c.give;
          c.vr += moved * 0.012 * (c.give - 1);
          c.vx = (c.vx - c.x * 0.045) * 0.86;
          c.vy = (c.vy - c.y * 0.045) * 0.86;
          c.vr = (c.vr - c.r * 0.05) * 0.85;
          c.x += c.vx;
          c.y += c.vy;
          c.r += c.vr;
        }
        const rest = Math.abs(c.x) + Math.abs(c.y) + Math.abs(c.r) + Math.abs(c.vx) + Math.abs(c.vy) < 0.12;
        if (rest && c.still) return;
        c.still = rest;
        c.el.style.opacity = "";
        c.el.style.transform = rest ? "" : `translate(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px) rotate(${c.r.toFixed(1)}deg)`;
      });
      if (held?.moved) shove(held.chip, held.chip.w / 2 + 70, 2.6);
    };

    const onDown = (e) => {
      const el = e.target.closest("[data-chip]");
      const chip = chips.find((c) => c.el === el);
      threw = false;
      if (!chip || e.button) return;
      held = { chip, id: e.pointerId, fromX: e.clientX - chip.x, fromY: e.clientY - chip.y, x: chip.x, y: chip.y, moved: false };
    };
    const onMove = (e) => {
      if (held?.id !== e.pointerId) return;
      held.x = e.clientX - held.fromX;
      held.y = e.clientY - held.fromY;
      if (!held.moved && Math.hypot(held.x - held.chip.x, held.y - held.chip.y) > 7) {
        held.moved = true;
        held.chip.el.classList.add("held");
        buzz();
      }
      if (!held.moved) {
        held.x = held.chip.x;
        held.y = held.chip.y;
      }
    };
    const onUp = (e) => {
      if (held?.id !== e.pointerId) return;
      held.chip.el.classList.remove("held");
      threw = held.moved;
      if (!threw) shove(held.chip, 230, 9 * (strong > 1 ? 1.5 : 1)); // a tap sends a ripple through the rest
      held = null;
    };
    // Letting go of a thrown chip is not a click
    const onClick = (e) => {
      if (!threw) return;
      threw = false;
      e.preventDefault();
      e.stopPropagation();
    };

    place();
    const sizes = new ResizeObserver(place);
    sizes.observe(area);
    const stop = whileSeen(area, step, 0);
    area.addEventListener("pointerdown", onDown);
    area.addEventListener("click", onClick, true);
    addEventListener("pointermove", onMove);
    addEventListener("pointerup", onUp);
    addEventListener("pointercancel", onUp);
    return () => {
      stop();
      sizes.disconnect();
      chips.forEach((c) => {
        c.el.style.opacity = c.el.style.transform = "";
        c.el.classList.remove("held");
      });
      area.removeEventListener("pointerdown", onDown);
      area.removeEventListener("click", onClick, true);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerup", onUp);
      removeEventListener("pointercancel", onUp);
    };
  }, [ref, key]);
}

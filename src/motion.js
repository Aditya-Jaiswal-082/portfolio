// Small helpers shared by the moving parts of the page.

export const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// Runs a function on every frame, only while the element is on screen.
// It gets the time, and how far the page scrolled since the last frame.
export function whileSeen(el, step, margin = "80px") {
  let frame = 0;
  let lastY = scrollY;
  const tick = (now) => {
    const moved = Math.max(-120, Math.min(120, scrollY - lastY));
    lastY = scrollY;
    step(now, moved);
    frame = requestAnimationFrame(tick);
  };
  const seen = new IntersectionObserver(
    ([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      lastY = scrollY;
      frame = requestAnimationFrame(tick);
    },
    { rootMargin: margin }
  );
  seen.observe(el);
  return () => {
    cancelAnimationFrame(frame);
    seen.disconnect();
  };
}

// Where the mouse or finger is on the screen, or null when there is none.
let pointer = null;
const track = (e) => (pointer = { x: e.clientX, y: e.clientY });
const drop = (e) => e.pointerType !== "mouse" && (pointer = null);
addEventListener("pointermove", track, { passive: true });
addEventListener("pointerdown", track, { passive: true });
addEventListener("pointerup", drop);
addEventListener("pointercancel", drop);
document.documentElement.addEventListener("pointerleave", () => (pointer = null));
export const pointerNow = () => pointer;

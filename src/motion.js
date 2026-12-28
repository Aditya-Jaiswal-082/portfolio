// Small helpers shared by the moving parts of the page.

export const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// Whether an element is on screen, worked out from its real position. An
// IntersectionObserver alone isn't enough: inside a frame, browsers can report
// everything as hidden during a view transition and never correct it.
export const onScreen = (el, margin = 0) => {
  const box = el.getBoundingClientRect();
  return box.height > 0 && box.bottom > -margin && box.top < innerHeight + margin;
};

// Calls back whenever the element may have come into view.
export function whenSeen(el, wake, margin = 0) {
  const seen = new IntersectionObserver(wake, { rootMargin: `${margin}px` });
  seen.observe(el);
  addEventListener("scroll", wake, { passive: true });
  addEventListener("resize", wake);
  return () => {
    seen.disconnect();
    removeEventListener("scroll", wake);
    removeEventListener("resize", wake);
  };
}

// Runs a function on every frame, only while the element is on screen.
// It gets the time, and how far the page scrolled since the last frame.
export function whileSeen(el, step, margin = 80) {
  let frame = 0;
  let lastY = scrollY;
  const tick = (now) => {
    frame = 0;
    if (!onScreen(el, margin)) return;
    const moved = Math.max(-120, Math.min(120, scrollY - lastY));
    lastY = scrollY;
    step(now, moved);
    frame = requestAnimationFrame(tick);
  };
  const wake = () => {
    if (frame) return;
    lastY = scrollY;
    frame = requestAnimationFrame(tick);
  };
  const stop = whenSeen(el, wake, margin);
  return () => {
    cancelAnimationFrame(frame);
    stop();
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

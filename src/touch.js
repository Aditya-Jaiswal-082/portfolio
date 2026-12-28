// What makes the site feel alive on a phone, where nothing hovers.

export const isTouch = () => matchMedia("(hover: none)").matches;

// A light tap from the phone itself, where the browser allows it (Android)
export const buzz = (ms = 8) => {
  try {
    navigator.vibrate?.(ms);
  } catch {
    // Not allowed here. Nothing depends on it.
  }
};

// How the phone is held, from -1 to 1 each way, measured from how it was first
// held. Stays at zero where there is no sensor or no permission (iPhone).
export const tilt = { x: 0, y: 0 };
let rest = null;
if (isTouch()) {
  addEventListener("deviceorientation", (e) => {
    if (e.gamma === null || e.beta === null) return;
    rest ??= { gamma: e.gamma, beta: e.beta };
    const turned = (angle, from) => Math.max(-1, Math.min(1, (angle - from) / 28));
    tilt.x += (turned(e.gamma, rest.gamma) - tilt.x) * 0.2;
    tilt.y += (turned(e.beta, rest.beta) - tilt.y) * 0.2;
    // Slowly accept the way it is held now as the new normal
    rest.gamma += (e.gamma - rest.gamma) * 0.004;
    rest.beta += (e.beta - rest.beta) * 0.004;
  });
}

// A drop of ink where the finger lands, on every tap
export function inkTaps() {
  if (!isTouch() || matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  const drop = (e) => {
    const el = document.createElement("i");
    el.className = "ink-tap";
    el.style.left = `${e.clientX}px`;
    el.style.top = `${e.clientY}px`;
    (e.target.closest("dialog") ?? document.body).append(el);
    setTimeout(() => el.remove(), 650);
  };
  addEventListener("click", drop);
  return () => removeEventListener("click", drop);
}

// Marks the item nearest the middle of the screen while scrolling, so rows
// light up under the thumb the way they do under a mouse.
export function lightMiddle(list) {
  if (!isTouch()) return () => {};
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle("lit", e.isIntersecting)), { rootMargin: "-42% 0px -42% 0px" });
  [...list.children].forEach((el) => seen.observe(el));
  return () => seen.disconnect();
}

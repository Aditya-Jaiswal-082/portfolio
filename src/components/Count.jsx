import { useEffect, useRef } from "react";

// Counts up to a number each time `run` changes. The real number is what is on
// the page, so it is always right without the animation.
export default function Count({ to, run }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!run) return;
    const el = ref.current;
    const from = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const t = Math.max(0, Math.min(1, (now - from) / 1100));
      el.textContent = Math.round(to * (1 - (1 - t) ** 3));
      if (t < 1) frame = requestAnimationFrame(tick);
    });
    return () => {
      cancelAnimationFrame(frame);
      el.textContent = to;
    };
  }, [run, to]);
  return <span ref={ref} className="count">{to}</span>;
}

import { useEffect, useRef, useState } from "react";
import { calm } from "../motion";

// Runs the drawing inside it when it is first seen, and again when it is
// tapped or the mouse enters. The children start over each time, but not before
// `rest` milliseconds have passed, so a drawing is never cut off halfway.
export default function Play({ as: Tag = "div", children, rest = 1800, ...props }) {
  const ref = useRef(null);
  const last = useRef(-Infinity); // when it last started
  const [run, setRun] = useState(0);
  useEffect(() => {
    if (calm()) return;
    const el = ref.current;
    const again = () => {
      if (performance.now() - last.current < rest) return;
      last.current = performance.now();
      setRun((n) => n + 1);
    };
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      again();
      seen.disconnect();
    }, { threshold: 0.45 });
    seen.observe(el);
    const onEnter = (e) => e.pointerType === "mouse" && last.current > 0 && again();
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("click", again);
    return () => {
      seen.disconnect();
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("click", again);
    };
  }, [rest]);
  const state = run ? "on" : calm() ? "" : "wait";
  return <Tag ref={ref} data-play={state} {...props}>{typeof children === "function" ? children(run) : <div key={run} className="play">{children}</div>}</Tag>;
}

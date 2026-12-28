import { Fragment, useEffect, useRef } from "react";
import { isTouch } from "../touch";
import { calm, pointerNow, whileSeen } from "../motion";

// A section heading made of liquid letters. They pour in the first time they
// are seen, ripple as the page scrolls, and swell towards the pointer.
export default function Title({ children, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    if (calm()) return;
    const el = ref.current;
    const letters = [...el.querySelectorAll(".tl")].map((node) => ({ node, s: -1, v: 0 }));
    let start = 0;
    const swell = isTouch() ? 0.62 : 0.4;
    letters.forEach((l) => (l.node.style.transform = "scaleY(0)"));
    const stop = whileSeen(el, (now, moved) => {
      const box = el.getBoundingClientRect();
      if (!start && box.top < innerHeight * 0.92) start = now;
      const pointer = pointerNow();
      const rush = Math.min(1, Math.abs(moved) / 26);
      const wave = ((innerHeight - box.top) / innerHeight) * 1.35 * box.width;
      letters.forEach((l, i) => {
        const x = box.left + l.node.offsetLeft + l.node.offsetWidth / 2;
        const y = box.top + l.node.offsetTop + l.node.offsetHeight / 2;
        let want = 0;
        if (!start || now - start < i * 34) want = -1;
        else {
          if (pointer) want += 0.42 * Math.exp(-(((x - pointer.x) / 95) ** 2) - ((y - pointer.y) / 90) ** 2);
          want += rush * swell * Math.exp(-(((x - box.left - wave) / 110) ** 2));
        }
        l.v = (l.v + (want - l.s) * 0.13) * 0.8;
        l.s += l.v;
        const s = Math.max(-1, l.s);
        l.node.style.transform = Math.abs(s) + Math.abs(l.v) < 0.002 ? "" : `scale(${(1 - s * 0.1).toFixed(3)}, ${(1 + s).toFixed(3)})`;
      });
    });
    return stop;
  }, [children]);

  return (
    <h2 ref={ref} className={`title-liquid ${className}`}>
      <span className="sr">{children}</span>
      <span aria-hidden="true">
        {children.split(" ").map((word, w) => (
          <Fragment key={w}>{w > 0 && " "}<span className="tw">{[...word].map((ch, i) => <span key={i} className="tl">{ch}</span>)}</span></Fragment>
        ))}
      </span>
    </h2>
  );
}

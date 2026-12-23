import { useEffect, useRef } from "react";

const glyphs = "ABDEFHJKLNPRSTUVXYZ023456789#%&/<>=+";
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// Text that arrives as code and resolves letter by letter. The real letters
// keep their space the whole time, so nothing around them moves.
export default function Decode({ children, play = true, pace = 45, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const cells = [...ref.current.querySelectorAll(".ch")];
    if (!play || still()) return;
    let frame;
    let start;
    let last = 0;
    const tick = (now) => {
      start ??= now;
      const shuffle = now - last > 48;
      if (shuffle) last = now;
      let busy = false;
      cells.forEach((cell, i) => {
        const left = 260 + i * pace - (now - start);
        if (left > 0) {
          busy = true;
          if (shuffle || !cell.dataset.g) cell.dataset.g = now - start > i * pace * 0.35 ? glyphs[Math.floor(Math.random() * glyphs.length)] : " ";
        } else delete cell.dataset.g;
      });
      if (busy) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      cells.forEach((cell) => delete cell.dataset.g);
    };
  }, [children, play, pace]);

  return (
    <>
    <span className="sr">{children}</span>
    <span ref={ref} className={`decode ${play ? "" : "waiting"} ${className}`} aria-hidden="true">
      {children.split(" ").map((word, w) => (
        <span key={`${word}${w}`} className="word">
          {[...word].map((letter, i) => <span key={i} className="ch"><span>{letter}</span></span>)}
        </span>
      ))}
    </span>
    </>
  );
}

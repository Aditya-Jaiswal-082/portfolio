import { useCallback, useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import Cover from "./Covers";
import { rubber } from "../rubber";
import { buzz, isTouch, tilt } from "../touch";
import { whileSeen } from "../motion";

const spring = { type: "spring", stiffness: 210, damping: 27 };

function Card({ project, i, at, lift, lean, width, shift, last, focused, flat, onPress }) {
  const d = useTransform(at, (v) => i - v);
  // The whole row leans left at the start and right at the end, so neither side sits empty.
  const x = useTransform(at, (v) => (i - v) * width * 0.7 + (last ? (v / last) * 2 - 1 : 0) * shift);
  const z = useTransform(d, (v) => (flat ? 0 : -Math.abs(v) * 260));
  const rotateY = useTransform([d, lean], ([v, t]) => (flat ? 0 : Math.max(-34, Math.min(34, v * -30)) + t * 9));
  const zIndex = useTransform(d, (v) => 20 - Math.round(Math.abs(v) * 4));
  const shade = useTransform(d, (v) => Math.min(0.62, Math.abs(v) * 0.55));
  const near = useTransform([d, lift], ([v, l]) => Math.max(0, 1 - Math.abs(v)) * l);
  const scale = useTransform(near, [0, 1], [1, 1.035]);
  const boxShadow = useTransform(near, (v) => `0 ${18 + v * 40}px ${40 + v * 50}px rgba(3, 8, 28, ${0.35 + v * 0.2})`);

  return (
    <motion.article className="card" style={{ width, marginLeft: -width / 2, x, z, rotateY, zIndex, scale, boxShadow }} aria-hidden={!focused}>
      <button type="button" className="card-hit" tabIndex={focused ? 0 : -1} aria-label={`${project.name}, open details`} onClick={(e) => onPress(i, e.currentTarget)}>
        <span className="card-top">
          {project.logo && <img src={project.logo} alt={`${project.name} logo`} draggable="false" />}
          <span className="card-name">{project.name}</span>
        </span>
        <Cover project={project} />
        <span className="card-foot">
          <span className="card-short">{project.short}</span>
          <span className="card-open">Details</span>
        </span>
      </button>
      <motion.span className="card-shade" style={{ opacity: shade }} />
    </motion.article>
  );
}

export default function Stage({ projects, onOpen }) {
  const box = useRef(null);
  const drag = useRef(null);
  const suppressClick = useRef(false);
  const at = useMotionValue(0);
  const lift = useMotionValue(0);
  const lean = useMotionValue(0); // follows the tilt of the phone
  const flat = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [{ width, shift }, setSize] = useState({ width: 560, shift: 0 });
  const last = projects.length - 1;

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const full = entry.contentRect.width;
      // Leave room for the heading and the buttons on short laptop screens
      const card = full < 700 ? full * 0.84 : Math.max(440, Math.min(640, (innerHeight - 410) * 1.36));
      setSize({ width: card, shift: (Math.min(1240, full - 40) - card) * 0.27 });
    });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  // On a phone the first card slides aside once, to show there are more
  useEffect(() => {
    if (flat || !isTouch()) return;
    let shown = false;
    return whileSeen(box.current, () => {
      lean.set(tilt.x);
      if (shown || drag.current || box.current.getBoundingClientRect().top > innerHeight * 0.45) return;
      shown = true;
      if (at.get() === 0) animate(at, [0, 0.34, 0], { duration: 1.5, delay: 0.5, ease: "easeInOut" });
    });
  }, [at, flat, lean]);

  const go = useCallback(
    (next, velocity = 0) => {
      const to = Math.max(0, Math.min(last, next));
      setIndex(to);
      buzz();
      animate(at, to, flat ? { duration: 0 } : { ...spring, velocity });
    },
    [at, last, flat]
  );

  // Asking for more at either end gives a small stretch instead of nothing.
  const step = (dir) => {
    const next = index + dir;
    if (next >= 0 && next <= last) return go(next);
    if (!flat) animate(at, [index, index + dir * 0.13, index], { duration: 0.45, ease: "easeOut" });
  };

  const down = (e) => {
    if (e.button) return;
    suppressClick.current = false;
    at.stop();
    drag.current = { startX: e.clientX, from: at.get(), moved: false, lastX: e.clientX, lastT: e.timeStamp, v: 0 };
    animate(lift, 1, { duration: 0.2 });
  };
  const move = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      box.current.setPointerCapture(e.pointerId);
    }
    if (!d.moved) return;
    const dt = Math.max(1, e.timeStamp - d.lastT);
    d.v = 0.7 * ((e.clientX - d.lastX) / dt) + 0.3 * d.v;
    d.lastX = e.clientX;
    d.lastT = e.timeStamp;
    at.set(rubber(d.from - dx / (width * 0.7), 0, last, 0.55));
  };
  const up = () => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    animate(lift, 0, { duration: 0.25 });
    if (!d.moved) return go(Math.round(at.get()));
    suppressClick.current = true;
    const perSecond = (-d.v * 1000) / (width * 0.7);
    go(Math.round(at.get() + Math.max(-0.8, Math.min(0.8, perSecond * 0.18))), perSecond);
  };

  const press = (i, el) => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    if (i === index) onOpen(projects[i], el);
    else go(i);
  };

  return (
    <div
      className="stage"
      role="group"
      aria-roledescription="carousel"
      aria-label="Main projects"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
    >
      <div ref={box} className="stage-box" style={{ height: width * 0.625 + (width < 420 ? 208 : 164) }} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        {projects.map((p, i) => (
          <Card key={p.id} project={p} i={i} at={at} lift={lift} lean={lean} width={width} shift={shift} last={last} focused={i === index} flat={flat} onPress={press} />
        ))}
      </div>
      <div className="stage-controls">
        <button type="button" className="round" aria-label="Previous project" onClick={() => step(-1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <p aria-live="polite">{index + 1} of {projects.length}</p>
        <button type="button" className="round" aria-label="Next project" onClick={() => step(1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
    </div>
  );
}

import { useEffect, useRef } from "react";
import { animate, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { roles } from "../content";
import { rubber } from "../rubber";
import { centerOf } from "../ink";
import { buzz } from "../touch";

const order = ["data", "dev"];

const icons = {
  data: <svg viewBox="0 0 24 24" className="icon-bars" aria-hidden="true"><rect x="3" y="11" width="4.500" height="10" rx="1" /><rect x="9.750" y="4" width="4.500" height="17" rx="1" /><rect x="16.500" y="8" width="4.500" height="13" rx="1" /></svg>,
  dev: <svg viewBox="0 0 24 24" className="icon-code" aria-hidden="true"><path d="M8 6l-6 6 6 6" /><path d="M16 6l6 6-6 6" /><path d="M13.500 4l-3 16" /></svg>,
};

// The marker is a drop of ink. A second drop trails behind it and the two
// stretch and pull apart like liquid when it moves. Tap a side or drag it.
export default function RoleSwitch({ role, onChange }) {
  const index = order.indexOf(role);
  const track = useRef(null);
  const drag = useRef(null);
  const suppressClick = useRef(false);
  const at = useMotionValue(index);
  const tail = useSpring(at, { stiffness: 90, damping: 14, mass: 0.7 });
  const x = useTransform(at, (v) => `${v * 100}%`);
  const tailX = useTransform(tail, (v) => `${v * 100}%`);
  const tailScale = useTransform([at, tail], ([a, b]) => Math.max(0.45, 1 - Math.abs(a - b) * 0.75));
  const ink = {
    data: useTransform(at, [0.25, 0.75], ["#0d1b3e", "#f3f4f7"]),
    dev: useTransform(at, [0.25, 0.75], ["#f3f4f7", "#0d1b3e"]),
  };

  useEffect(() => {
    const run = animate(at, index, { type: "spring", stiffness: 260, damping: 24 });
    return () => run.stop();
  }, [at, index]);

  const choose = (next) => {
    buzz(12);
    if (next === role) animate(at, index, { type: "spring", stiffness: 260, damping: 18 });
    else onChange(next, centerOf(track.current.querySelectorAll("button")[order.indexOf(next)]));
  };

  const down = (e) => {
    if (e.button) return;
    suppressClick.current = false;
    drag.current = { startX: e.clientX, from: at.get(), moved: false };
  };
  const move = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true;
      track.current.setPointerCapture(e.pointerId);
    }
    if (d.moved) at.set(rubber(d.from + dx / (track.current.offsetWidth / 2), 0, 1, 0.22));
  };
  const up = () => {
    const d = drag.current;
    drag.current = null;
    if (!d?.moved) return;
    suppressClick.current = true;
    choose(order[at.get() > 0.5 ? 1 : 0]);
  };

  return (
    <div ref={track} className="switch" role="group" aria-label="Show my work as" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      <svg className="lens" aria-hidden="true">
        <filter id="liquid" x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="7" />
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10" />
        </filter>
      </svg>
      <span className="switch-ink" aria-hidden="true">
        <motion.i style={{ x: tailX, scale: tailScale }} />
        <motion.i style={{ x }} />
      </span>
      {order.map((id) => (
        <motion.button
          key={id}
          type="button"
          style={{ color: ink[id] }}
          aria-pressed={id === role}
          onClick={() => {
            if (!suppressClick.current) choose(id);
            suppressClick.current = false;
          }}
        >
          {icons[id]}
          {roles[id].label}
        </motion.button>
      ))}
    </div>
  );
}

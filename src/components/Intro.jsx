import { useEffect, useRef } from "react";
import { stage } from "../stage";

const COUNT = 2500;
const LIFT = 950;
const clamp = (v) => Math.max(0, Math.min(1, v));
const inOut = (v) => (v < 0.5 ? 4 * v ** 3 : 1 - (-2 * v + 2) ** 3 / 2);

const Reel = ({ digits }) => (
  <span className="reel"><span>{digits.map((d, i) => <i key={i}>{d}</i>)}</span></span>
);

// A counter rolls to 100 while particles gather into the logo. Then the dark
// sheet drips away upwards and the logo takes its place in the hero.
export default function Intro({ onReveal, onDone }) {
  const root = useRef(null);
  const reels = useRef(null);
  const skip = useRef(null);

  useEffect(() => {
    const [hundreds, tens, units] = [...reels.current.querySelectorAll(".reel > span")];
    const drips = Array.from({ length: 9 }, () => ({ at: Math.random(), long: 0.35 + Math.random() * 0.65, wide: 0.035 + Math.random() * 0.05 }));
    let start;
    let frame;
    let revealed = false;
    let offset = 0;
    stage.gather = 0;
    stage.home = 0;
    stage.edge = Infinity;

    skip.current = () => {
      if (start !== undefined) offset = Math.max(offset, COUNT - (performance.now() - start));
    };
    const onKey = (e) => (e.key === "Escape" || e.key === "Enter") && skip.current();
    addEventListener("keydown", onKey);

    const roll = (el, value) => (el.style.transform = `translateY(${-value}em)`);

    const tick = (now) => {
      start ??= now;
      const time = now - start + offset;
      const n = Math.min(100, 100 * inOut(clamp((time - 100) / (COUNT - 350))));
      // Like a real odometer: a wheel only turns while the one before passes 9
      const carry = (v) => Math.max(0, (v % 1) * 10 - 9);
      const t = n / 10;
      roll(units, n % 10);
      roll(tens, (Math.floor(t) % 10) + carry(t));
      roll(hundreds, Math.floor(n / 100) + (n < 100 ? Math.max(0, n - 99) : 0));
      stage.gather = inOut(clamp(time / (COUNT - 250)));

      const lift = clamp((time - COUNT) / LIFT);
      if (lift > 0) {
        if (!revealed) {
          revealed = true;
          onReveal();
        }
        const w = innerWidth;
        const h = innerHeight;
        const y = h * (1.35 - 1.45 * inOut(lift));
        const hang = h * 0.32 * Math.sin(Math.PI * clamp(lift * 1.1));
        let d = `M0 0H${w}V${y.toFixed(1)}`;
        for (let i = 150; i >= 0; i--) {
          const x = i / 150;
          const drop = drips.reduce((sum, p) => sum + p.long * Math.exp(-(((x - p.at) / p.wide) ** 2)), 0);
          d += `L${(x * w).toFixed(1)} ${(y + hang * Math.min(1.1, drop)).toFixed(1)}`;
        }
        root.current.style.clipPath = `path("${d}Z")`;
        stage.home = clamp(lift * 1.15);
        stage.edge = y + hang * 0.4;
      }
      if (lift >= 1) {
        stage.home = 1;
        stage.edge = -1;
        onDone();
      } else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("keydown", onKey);
      stage.gather = 1;
      stage.home = 1;
      stage.edge = -1;
    };
    // Plays once from start to end
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const wheel = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
  return (
    <div ref={root} className="intro" role="status" aria-label="Loading">
      <div ref={reels} className="odometer" aria-hidden="true">
        <Reel digits={[0, 1]} />
        <Reel digits={wheel} />
        <Reel digits={wheel} />
      </div>
      <button type="button" onClick={() => skip.current?.()}>Skip</button>
    </div>
  );
}

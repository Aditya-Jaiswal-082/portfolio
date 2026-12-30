import { useEffect, useRef, useState } from "react";
import { easeInOut, motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import Dashboard from "./Dashboard";
import Tide from "./Tide";
import Title from "./Title";
import mindlytics from "../assets/mindlytics.webp";
import takimo from "../assets/mindlytics-takimo.webp";

const rows = [
  ["fullName", "runs", "ballsFaced", "sixes", "strikeRate"],
  ["Devon Conway", "1", "6", "0", "16.66"],
  ["Ruturaj Gaikwad", "92", "50", "9", "184.00"],
  ["Moeen Ali", "23", "17", "1", "135.29"],
];

const stories = {
  data: {
    title: "How I build a dashboard",
    layers: [
      ["Raw data", "Batting scorecards from every IPL season, 2008 to 2023, as CSV.",
        <table key="t"><tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c) => <td key={c}>{c}</td>)}</tr>)}</tbody></table>],
      ["Cleaned in Pandas", "Unused columns dropped, types fixed, duplicates removed.",
        <pre key="p">{`df = df.drop(columns=[\n  "link", "commentary",\n  "runningOver", "minutes"])\ndf = df.drop_duplicates()`}</pre>],
      ["DAX measures", "Strike rate from total runs and balls, never an average of averages.",
        <pre key="d">{`Strike Rate = 100 *\nDIVIDE(\n  SUM(clean_data[runs]),\n  SUM(clean_data[ballsFaced]))`}</pre>],
      ["Dashboard", "Four headline figures and three charts, ready to explore.", <Dashboard key="s" />],
    ],
  },
  dev: {
    title: "How Mindlytics works",
    layers: [
      ["Check in", "Mood, energy, stress, sleep and support, in one sentence.",
        <p key="a" className="slab-say">Today feels <b>good</b> and I&apos;m <b>calm</b>. My energy is <b>high</b> and stress is <b>low</b>. I slept <b>8 hours</b>.</p>],
      ["Trends", "Finds what goes with better days, from every check-in.",
        <svg key="b" viewBox="0 0 480 300" fill="currentColor">
          {[["Good energy", 1.8], ["Low stress", 1.7], ["7+ hours of sleep", 1.5], ["Friends", 1.4]].map(([label, v], i) => (
            <g key={label} transform={`translate(34 ${38 + i * 62})`}>
              <text y="14" fontSize="21" fontWeight="650">{label}</text>
              <text x="412" y="14" fontSize="21" fontWeight="750" textAnchor="end">+{v}</text>
              <rect y="25" width="412" height="13" rx="6.500" opacity="0.25" />
              <rect y="25" width={v * 206} height="13" rx="6.500" fill="#ff5a48" />
            </g>
          ))}
        </svg>],
      ["Takimo", "A companion whose replies change with your mood.", <img key="c" src={takimo} alt="Takimo, the Mindlytics companion" />],
      ["App", "One calm place. What you write is encrypted before it's stored.", <img key="d" src={mindlytics} alt="The Mindlytics app" />],
    ],
  },
};

const TILT = 56;
const RISE = Math.sin((TILT * Math.PI) / 180);

function Layer({ k, count, spread, gap, children }) {
  const z = useTransform(spread, (v) => (k - (count - 1) / 2) * (3 + v * gap));
  return <motion.div className={`slab slab-${k}`} style={{ z }}>{children}</motion.div>;
}

function Label({ k, count, spread, gap, title, text }) {
  const y = useTransform(spread, (v) => -(k - (count - 1) / 2) * v * gap * RISE);
  const opacity = useTransform(spread, [0.3 + k * 0.12, 0.6 + k * 0.12], [0, 1]);
  return (
    <motion.li style={{ y, opacity }}>
      <b>{title}</b>
      <span>{text}</span>
    </motion.li>
  );
}

// Scrolling lifts the finished screen, pulls it apart into the layers it is
// made of, then puts it back together.
export default function Explode({ role }) {
  const { title, layers } = stories[role];
  const box = useRef(null);
  const still = useReducedMotion();
  const [{ wide, gap }, setSize] = useState({ wide: true, gap: 100 });
  useEffect(() => {
    // Spread the layers as far as the height of the screen allows.
    const sync = () => {
      const roomy = innerWidth > 820;
      // Tall phones also show a line of text for every layer
      const free = innerHeight - (roomy ? 500 : innerHeight >= 780 ? 690 : 520);
      setSize({ wide: roomy, gap: Math.max(38, Math.min(140, free / 2.5)) });
    };
    sync();
    addEventListener("resize", sync);
    return () => removeEventListener("resize", sync);
  }, []);

  const { scrollYProgress } = useScroll({ target: box, offset: ["start start", "end end"] });
  // The layers follow the scroll on a soft spring, so the steps of a mouse
  // wheel or a quick flick turn into one slow movement
  const p = useSpring(scrollYProgress, { stiffness: 42, damping: 16, mass: 1.1, restDelta: 0.0002 });
  const soft = { ease: easeInOut };
  const spread = useTransform(p, [0.1, 0.42, 0.64, 0.92], still ? [1, 1, 1, 1] : [0, 1, 1, 0], soft);
  const rotateX = useTransform(p, [0.02, 0.34, 0.68, 0.97], still ? [TILT, TILT, TILT, TILT] : [0, TILT, TILT, 0], soft);
  const rotateZ = useTransform(p, [0.02, 0.34, 0.68, 0.97], still ? [-40, -40, -40, -40] : [0, -40, -40, 0], soft);
  const scale = useTransform(p, [0.02, 0.34, 0.68, 0.97], still ? [1, 1, 1, 1] : wide ? [1.45, 1, 1, 1.45] : [1.3, 1, 1, 1.3], soft);
  const x = useTransform(p, [0.04, 0.36, 0.66, 0.95], still || !wide ? [wide ? -190 : 0, wide ? -190 : 0, wide ? -190 : 0, wide ? -190 : 0] : [0, -190, -190, 0], soft);

  return (
    <section ref={box} className={`explode explode-${role}`} aria-label={title}>
      {role === "data" && <Tide />}
      <div className="explode-pin">
        <Title className="wrap">{title}</Title>
        <div className="explode-stage">
          <motion.div className="slabs" style={{ x, rotateX, rotateZ, scale }} aria-hidden="true">
            {layers.map(([name, , face], k) => (
              <Layer key={name} k={k} count={layers.length} spread={spread} gap={gap}>{face}</Layer>
            ))}
          </motion.div>
          <ol className="explode-labels">
            {layers.map(([name, text], k) => (
              <Label key={name} k={k} count={layers.length} spread={spread} gap={wide ? gap : 0} title={name} text={text} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

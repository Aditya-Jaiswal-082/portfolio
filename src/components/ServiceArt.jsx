// Small drawings for the developer view. Each one builds the thing it is
// about: a page, an app, a booking and a dashboard.
// SLOW stretches the whole build without changing its order.
const SLOW = 1.9;
const at = (s) => ({ animationDelay: `${(s * SLOW).toFixed(2)}s` });
const Block = ({ d, ...props }) => <rect className="pop" style={at(d)} rx="5" {...props} />;

const art = [
  <svg key="web" viewBox="0 0 320 150">
    <rect className="line" x="2" y="2" width="316" height="146" rx="12" pathLength="1" />
    <path className="line" d="M2 30H318" pathLength="1" style={at(0.15)} />
    {[18, 32, 46].map((x, i) => <circle key={x} className="pop" style={at(0.3 + i * 0.06)} cx={x} cy="16" r="4" />)}
    <Block d={0.5} x="18" y="46" width="128" height="22" />
    <Block d={0.6} x="18" y="76" width="96" height="9" />
    <Block d={0.7} x="18" y="106" width="70" height="24" rx="12" className="pop light" />
    <Block d={0.8} x="172" y="46" width="128" height="40" />
    {[0, 1, 2].map((i) => <Block key={i} d={0.95 + i * 0.1} x={172 + i * 44} y="96" width="40" height="34" />)}
  </svg>,
  <svg key="app" viewBox="0 0 320 150">
    {[74, 178].map((x, k) => (
      <g key={x}>
        <rect className="line" x={x} y="2" width="72" height="146" rx="13" pathLength="1" style={at(k * 0.15)} />
        <Block d={0.4 + k * 0.1} x={x + 10} y="16" width="34" height="9" />
        {[0, 1, 2].map((i) => <rect key={i} className={`slide ${i === k ? "light" : ""}`} style={at(0.55 + i * 0.12 + k * 0.1)} x={x + 10} y={34 + i * 34} width="52" height="27" rx="6" />)}
      </g>
    ))}
    <path className="line" d="M150 62H174M150 88H174" pathLength="1" style={at(1.2)} />
  </svg>,
  <svg key="pay" viewBox="0 0 320 150">
    {Array.from({ length: 12 }, (_, i) => (
      <rect key={i} className={`pop ${i === 6 ? "" : "hollow"}`} style={at(0.1 + i * 0.05 + (i === 6 ? 0.7 : 0))} x={4 + (i % 4) * 46} y={6 + Math.floor(i / 4) * 48} width="38" height="40" rx="8" />
    ))}
    <path className="line" d="M182 75H214" pathLength="1" style={at(1.15)} />
    <circle className="pop light" cx="266" cy="75" r="48" style={at(1.3)} />
    <path className="line tick" d="M246 76L260 91L288 60" pathLength="1" style={at(1.6)} />
  </svg>,
  <svg key="dash" viewBox="0 0 320 150">
    {[46, 74, 58, 96, 82, 124].map((h, i) => <rect key={i} className={`grow ${i === 5 ? "light" : ""}`} style={at(0.1 + i * 0.09)} x={6 + i * 53} y={146 - h} width="42" height={h} rx="6" />)}
    <path className="line" d="M27 78L80 48L133 66L186 26L239 42L292 8" pathLength="1" style={at(0.85)} />
  </svg>,
];

export default function ServiceArt({ n }) {
  return <div className="art" aria-hidden="true">{art[n]}</div>;
}

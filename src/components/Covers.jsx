import { useState } from "react";
import { useSmall } from "../useSmall";
import Dashboard from "./Dashboard";

const complaints = [["Wrong item", 7738], ["Items missing", 7737], ["Rude delivery person", 7643], ["Very late", 7592], ["Not fresh", 7580], ["Horrible experience", 7529]];

const Refund = () => (
  <svg viewBox="0 0 1280 800" role="img" aria-label="45.8% of on-time orders and 46.1% of late orders ended in a refund. Refunds are split almost evenly between six complaints.">
    <rect width="1280" height="800" className="dash-page" />
    <rect x="40" y="36" width="1200" height="270" rx="10" className="dash-box" />
    <text x="72" y="88" className="dash-title big">Late orders are refunded about as often as on-time ones</text>
    {[["On time", 45.8, "dash-bar"], ["Late", 46.1, "dash-hot"]].map(([label, value, style], i) => (
      <g key={label} transform={`translate(72 ${124 + i * 82})`}>
        <text y="44" className="dash-text big">{label}</text>
        <rect x="150" width={value * 18} height="62" className={style} />
        <text x={166 + value * 18} y="45" className="dash-title big">{value}%</text>
      </g>
    ))}
    <rect x="40" y="326" width="1200" height="438" rx="10" className="dash-box" />
    <text x="72" y="380" className="dash-title big">Refunds by complaint, almost evenly split</text>
    {complaints.map(([label, count], i) => (
      <g key={label} transform={`translate(72 ${404 + i * 57})`}>
        <text y="33" className="dash-text big">{label}</text>
        <rect x="330" width={(count / 7738) * 660} height="44" className="dash-bar" />
        <text x={350 + (count / 7738) * 660} y="33" className="dash-text big">{count.toLocaleString("en")}</text>
      </g>
    ))}
  </svg>
);

// Monthly sales in thousands of dollars, read from the Power BI chart
const sales = {
  2019: [19, 21, 52, 39, 52, 41, 39, 33, 74, 44, 79, 79],
  2020: [55, 53, 63, 52, 66, 68, 61, 77, 119, 90, 132, 165],
};
const line = (values) => values.map((v, i) => `${i ? "L" : "M"}${90 + i * 58} ${690 - v * 2.4}`).join("");

const Superstore = () => (
  <svg viewBox="0 0 1280 800" role="img" aria-label="$1.6M sales, 22K items and $175K profit. Sales were higher in every month of 2020 than in 2019, while the profit margin fell from about 14% to 9%.">
    <rect width="1280" height="800" className="dash-page" />
    {[["Sales", "$1.6M"], ["Items sold", "22K"], ["Profit", "$175K"]].map(([label, value], i) => (
      <g key={label} transform={`translate(${40 + i * 408} 36)`}>
        <rect width="384" height="184" rx="10" className="dash-box" />
        <text x="32" y="104" className="dash-num big">{value}</text>
        <text x="35" y="152" className="dash-text big">{label}</text>
      </g>
    ))}
    <rect x="40" y="244" width="792" height="520" rx="10" className="dash-box" />
    <text x="72" y="300" className="dash-title big">Sales by month</text>
    <path d="M90 690H728" className="dash-axis" />
    <path d={line(sales[2019])} className="dash-line" />
    <path d={line(sales[2020])} className="dash-line hot" />
    <text x="742" y={690 - 79 * 2.4 + 10} className="dash-text big">2019</text>
    <text x="742" y={690 - 165 * 2.4 + 10} className="dash-title big">2020</text>
    <text x="90" y="738" className="dash-text big">Jan</text>
    <text x="728" y="738" textAnchor="end" className="dash-text big">Dec</text>
    <rect x="856" y="244" width="384" height="520" rx="10" className="dash-box" />
    <text x="888" y="300" className="dash-title big">Profit margin</text>
    {[["2019", 14, "dash-bar"], ["2020", 9, "dash-hot"]].map(([label, value, style], i) => (
      <g key={label} transform={`translate(${892 + i * 172} 0)`}>
        <rect y={690 - value * 21} width="140" height={value * 21} className={style} />
        <text x="70" y={672 - value * 21} textAnchor="middle" className="dash-title big">{value}%</text>
        <text x="70" y="738" textAnchor="middle" className="dash-text big">{label}</text>
      </g>
    ))}
  </svg>
);

// Small screens get the same findings with fewer, larger marks.
const Compact = ({ title, tiles, bars }) => (
  <svg viewBox="0 0 640 400" role="img" aria-label={`${title}. ${[...(tiles ?? []), ...(bars ?? [])].map((v) => `${v[0]} ${v[1]}`).join(", ")}`}>
    <rect width="640" height="400" className="dash-page" />
    <rect x="16" y="16" width="608" height="368" rx="12" className="dash-box" />
    <text x="40" y="64" className="dash-title big">{title}</text>
    {tiles?.map(([label, value], i) => (
      <g key={label} transform={`translate(${40 + i * 290} 0)`}>
        <text y="154" className="dash-num">{value}</text>
        <text y="192" className="dash-text big">{label}</text>
      </g>
    ))}
    {bars.map(([label, value, share, hot], i) => {
      const y = (tiles ? 218 : 92) + i * (tiles ? 82 : 144);
      return (
        <g key={label} transform={`translate(40 ${y})`}>
          <text y="26" className="dash-text big">{label}</text>
          <text x="560" y="26" textAnchor="end" className="dash-title big">{value}</text>
          <rect y="38" width="560" height={tiles ? 26 : 74} className="dash-page" />
          <rect y="38" width={5.6 * share} height={tiles ? 26 : 74} className={hot ? "dash-hot" : "dash-bar"} />
        </g>
      );
    })}
  </svg>
);

const compact = {
  refund: { title: "Orders refunded", bars: [["On time", "45.8%", 45.8], ["Late", "46.1%", 46.1, 1]] },
  ipl: { title: "IPL batting, 2008–2023", tiles: [["Runs", "305K"], ["Sixes", "11.8K"]], bars: [["V Kohli", "7,263", 100, 1], ["S Dhawan", "6,617", 91]] },
  superstore: { title: "Superstore sales", tiles: [["Sales", "$1.6M"], ["Profit", "$175K"]], bars: [["Margin 2019", "14%", 90], ["Margin 2020", "9%", 58, 1]] },
};

const drawn = { refund: Refund, ipl: Dashboard, superstore: Superstore };

export default function Cover({ project }) {
  const [ready, setReady] = useState(false);
  const small = useSmall(700);
  const Drawing = drawn[project.id];
  if (Drawing && small) return <span className="cover"><Compact {...compact[project.id]} /></span>;
  if (Drawing) return <span className="cover"><Drawing /></span>;
  return (
    <span className={`cover ${ready ? "" : "shimmer"}`}>
      <img src={project.image} alt={project.imageAlt} draggable="false" ref={(el) => el?.complete && !ready && setReady(true)} onLoad={() => setReady(true)} style={{ opacity: ready ? 1 : 0 }} />
    </span>
  );
}

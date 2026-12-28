// The IPL dashboard, redrawn from the Power BI file: same four cards and three
// charts in the same places, with figures worked out from clean_data.csv. Strike
// rate is total runs / total balls, not the average of each innings.

const players = [
  ["Virat Kohli", 5586, 7263], ["Shikhar Dhawan", 5203, 6617], ["Rohit Sharma", 4776, 6211], ["David Warner", 4572, 6397],
  ["Suresh Raina", 4043, 5528], ["Robin Uthappa", 3799, 4952], ["MS Dhoni", 3739, 5082], ["Ajinkya Rahane", 3565, 4400],
  ["Ambati Rayudu", 3409, 4348], ["Gautam Gambhir", 3404, 4217], ["AB de Villiers", 3403, 5162], ["Dinesh Karthik", 3403, 4516],
];
const venues = [["Brabourne", 139.8], ["Bengaluru", 136.8], ["Mohali", 134.4], ["Wankhede", 133.5], ["Delhi", 131.6], ["Kolkata", 130.7], ["Jaipur", 125.7], ["Chennai", 125.3]];
const cards = [["Total runs", "305K"], ["Strike rate", "129.3"], ["Total matches", "1,024"], ["Total sixes", "11.8K"]];

export default function Dashboard() {
  return (
    <svg viewBox="0 0 1280 800" className="dash" role="img" aria-label="IPL batting dashboard: 305K runs, 1,024 matches and 11.8K sixes, with charts by player and by venue">
      <rect width="1280" height="800" className="dash-page" />
      {cards.map(([label, value], i) => (
        <g key={label} transform={`translate(${40 + i * 304} 36)`}>
          <rect width="288" height="150" rx="10" className="dash-box" />
          <text x="24" y="86" className="dash-num">{value}</text>
          <text x="25" y="124" className="dash-text">{label}</text>
        </g>
      ))}
      <g transform="translate(40 206)">
        <rect width="440" height="558" rx="10" className="dash-box" />
        <text x="24" y="42" className="dash-title">Balls faced by batter</text>
        {players.map(([name, balls], i) => (
          <g key={name} transform={`translate(24 ${66 + i * 40})`}>
            <text y="20" className="dash-text">{name}</text>
            <rect x="172" width={(balls / 5586) * 220} height="26" className={i ? "dash-bar" : "dash-hot"} />
          </g>
        ))}
      </g>
      <g transform="translate(496 206)">
        <rect width="408" height="558" rx="10" className="dash-box" />
        <text x="24" y="42" className="dash-title">Runs against balls faced</text>
        <path d="M44 84V500H384" className="dash-axis" />
        {players.map(([name, balls, runs], i) => (
          <circle key={name} cx={64 + ((balls - 3300) / 2400) * 300} cy={484 - ((runs - 4000) / 3500) * 380} r="15" className={i ? "dash-dot" : "dash-hot"} />
        ))}
        <text x="356" y="112" textAnchor="end" className="dash-text">Virat Kohli</text>
        <text x="44" y="534" className="dash-text">Balls faced</text>
      </g>
      <g transform="translate(920 206)">
        <rect width="320" height="558" rx="10" className="dash-box" />
        <text x="24" y="42" className="dash-title">Strike rate by venue</text>
        <text x="24" y="70" className="dash-text">Main home grounds</text>
        {venues.map(([name, rate], i) => (
          <g key={name} transform={`translate(${26 + i * 34.500} 0)`}>
            <rect y={418 - rate * 2.4} width="26" height={rate * 2.4} className={i ? "dash-bar" : "dash-hot"} />
            <text transform="translate(19 432) rotate(90)" className="dash-text">{name}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

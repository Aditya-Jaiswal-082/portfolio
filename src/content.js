// Everything you may want to edit lives in this file.
// "data" is the main screen, "dev" is the other side of the switch.

import resume from "./assets/Aditya_Jaiswal_BI_Data_Analyst_Resume.pdf?url";
import purakam from "./assets/purakam.webp";
import mindlytics from "./assets/mindlytics.webp";
import dayflow from "./assets/dayflow-wide.webp";
import parcelswift from "./assets/parcelswift.webp";
import purakamLogo from "./assets/logo-purakam.webp";
import iplScreen from "./assets/ipl-powerbi.webp";
import parcelLogo from "./assets/logo-parcelswift.webp";
import dayflowLogo from "./assets/logo-dayflow.webp";
import mindlyticsLogo from "./assets/logo-mindlytics.webp";
import refinerLogo from "./assets/logo-refiner.webp";
import tictacLogo from "./assets/logo-ticgridtoe.webp";
import finotesLogo from "./assets/logo-finotes.webp";
import todoLogo from "./assets/logo-mytodo.webp";

const github = "https://github.com/Aditya-Jaiswal-082";

export const person = {
  name: "Aditya Jaiswal",
  email: import.meta.env.VITE_CONTACT_EMAIL?.trim() || null,
  phone: "+91 97224 04430",
  linkedin: "https://linkedin.com/in/adityajaiswaldev",
  github,
  // Only the data resume is on the site, and only in the data view.
  resume: import.meta.env.MODE === "preview-page" ? null : resume,
  resumeName: "Aditya_Jaiswal_BI_Data_Analyst_Resume.pdf",
};

export const emailjsConfig = {
  service: "service_ip76gts",
  template: "template_0zezcrq",
  publicKey: "A0QhgCQqXpQWvecS_",
};

const projects = {
  refund: {
    name: "Quick-Commerce Delivery & Refund Analysis",
    short: "Late delivery wasn't the reason people asked for refunds.",
    year: "2026",
    tools: ["Python", "Pandas", "SQL", "Excel"],
    points: [
      "Tested 100K orders from a public Kaggle dataset with a chi-square test in Python.",
      "Split refunds by complaint, platform and category in SQL and Pandas.",
      "Checked every field first and reported 4 data-quality risks, including corrupted timestamps.",
    ],
    found: "46.1% of late orders were refunded, against 45.8% of on-time ones (p = 0.54). The six complaint types are almost evenly split too, at 16–17% each.",
    next: "Don't pay for faster delivery to cut refunds. No single complaint fixes it either, so first confirm how a refund gets recorded.",
    caution: "The data looks synthetic: every order rated 1 or 2 is marked as a refund, and no other order is. It shows my method, not a real company's results.",
    code: `${github}/delivery_refund`,
  },
  ipl: {
    name: "IPL Batting Performance Dashboard",
    short: "Sixteen seasons of batting, cleaned and made easy to compare.",
    screen: iplScreen,
    screenAlt: "The IPL dashboard in Power BI: 305K runs, a 129.29 strike rate, and charts by batter and venue",
    year: "2026",
    tools: ["Power BI", "DAX", "Python", "Pandas"],
    points: [
      "Cleaned 15,720 batting innings in Pandas.",
      "Built a Power BI dashboard of 305K runs from 1,024 matches (2008–2023), with DAX measures for runs, sixes and strike rate.",
    ],
    found: "Scoring has sped up, from 121 runs per 100 balls in 2013 to 142 in 2023. The batter with the most runs isn't the fastest: Virat Kohli scores at 130, Andre Russell at 174.",
    next: "Compare batters within the same season, with a minimum number of balls faced. Career totals favour long careers over fast scoring.",
    code: `${github}/IPL`,
  },
  superstore: {
    name: "Superstore Sales Dashboard",
    short: "Sales jumped in 2020, but profit didn't keep up.",
    year: "2026",
    tools: ["Power BI", "DAX"],
    points: [
      "Built an interactive Power BI dashboard with DAX for $1.6M sales, $175K profit and 22K items across 4 regions.",
      "Compared 2019 and 2020 by month, and broke sales down by region, segment, category and payment mode.",
    ],
    found: "Sales grew about 75% in 2020, from $0.57M to $1.0M, but profit grew only about 15%. The margin fell from about 14% to 9%.",
    next: "Find what cut the margin, starting with discounts and product mix, before spending to grow sales further.",
  },
  purakam: {
    logo: purakamLogo,
    image: purakam,
    imageAlt: "The Purakam home page, with a search box for home services",
    name: "Purakam",
    short: "Client project: a live platform for booking electricians and repairs at home.",
    year: "2026",
    tools: ["FastAPI", "PostgreSQL", "React Native", "Flask", "Socket.IO", "Razorpay"],
    points: [
      "Built a FastAPI backend with 55 endpoints, a Flask website and a React Native app.",
      "Gave customers, partners and admins their own access with role-based permissions and Google sign-in.",
      "Automated payments and refunds with Razorpay, with prices always calculated on the server.",
      "Sent job offers, booking updates and chat in real time with Socket.IO.",
      "Covered booking, payment and security rules with 124 passing automated tests.",
    ],
    live: "https://www.purakam.com",
  },
  parcel: {
    logo: parcelLogo,
    name: "ParcelSwift",
    image: parcelswift,
    imageAlt: "ParcelSwift homepage, with a parcel waiting beside a delivery auto in a small 3D city",
    short: "Door-to-door parcel delivery, with a 3D city that carries the parcel as you scroll.",
    year: "2025",
    tools: ["React", "Three.js", "Node.js", "Express", "MongoDB", "Google Maps APIs"],
    points: [
      "Built a homepage in Three.js where scrolling carries a parcel through a small 3D city.",
      "Made separate dashboards for customers, agents and admins, with role-based access and two-step login for admins.",
      "Worked out every price on the server from the real road distance, using the Google Distance Matrix API.",
      "Covered logins, prices and private details with 28 automated security tests.",
    ],
    live: "https://parcelswift.vercel.app",
    code: `${github}/parcel`,
  },
  dayflow: {
    logo: dayflowLogo,
    name: "DayFlow AJ",
    short: "Routines, notes, expenses and split bills in one app that installs straight from the browser.",
    year: "2026",
    image: dayflow,
    imageAlt: "DayFlow AJ, showing today's tasks",
    tools: ["React", "Vite", "Recharts", "PWA"],
    points: [
      "Made it install on a phone straight from the browser, with its own icon and full screen, and no app store.",
      "Built it mobile-first. It keeps your data in the browser, using React hooks and Context.",
      "Checked scheduling, statistics and bill-splitting logic with 371 passing assertions, kept separate from the UI.",
    ],
    live: "https://dayflowaj.vercel.app",
    code: `${github}/DayFlowAJ`,
  },
  mindlytics: {
    logo: mindlyticsLogo,
    image: mindlytics,
    imageAlt: "Mindlytics, asking how today feels, with Takimo the companion floating over a beach",
    name: "Mindlytics",
    short: "A mood companion: check in, talk it through, and see what your better days share.",
    // What the data view says about the same project
    dataShort: "Turns daily check-ins into mood trends: a 7-day average, and what goes with better days.",
    year: "2025",
    tools: ["Python", "Flask", "JavaScript", "HTML", "CSS"],
    points: [
      "Turned a long survey into one sentence people fill in: mood, feelings, energy, stress, sleep and support.",
      "Built a trends page with a 7-day average, the hardest and easiest times of the week, and what goes with better days. It says plainly that a pattern doesn't prove a cause.",
      "Created Takimo, a 3D companion whose replies change with the person's mood. They come from the app's own program, so chats aren't sent to an AI company.",
      "Encrypts check-ins, notes and chats before storing them. People can download their data, and closing an account deletes it within 48 hours.",
    ],
    live: "https://mindlytics-1.onrender.com",
    // Add code: `${github}/Mindlytics-1` here once that repo is public.
  },
  refiner: {
    logo: refinerLogo,
    tools: ["FastAPI", "React", "Pydantic"],
    name: "Prompt Refinement System",
    short: "Prototype that turns raw text into a structured AI prompt. FastAPI and React.",
    code: `${github}/MultiModalRefiner`,
  },
  tictac: {
    logo: tictacLogo,
    tools: ["React Native", "Expo"],
    name: "Tic-Grid-Toe",
    short: "A tic-tac-toe game for phone and web. React Native and Expo.",
    live: "https://ticgridtoe.vercel.app",
    code: `${github}/TicTacToeApp-Expo`,
  },
  // These two are kept here but not shown. Add their ids to a list in roles to bring them back.
  finotes: {
    logo: finotesLogo,
    name: "Finotes",
    short: "A mobile notes app. React Native and Expo.",
    code: `${github}/Finotes`,
  },
  todo: {
    logo: todoLogo,
    name: "MY-TO-DO",
    short: "A small to-do list in plain HTML, CSS and JavaScript.",
    code: `${github}/MY-TO-DO`,
  },
};

const pick = (...ids) => ids.map((id) => ({ id, ...projects[id] }));

export const job = {
  title: "Product Analyst",
  company: "Exxat",
  dates: "March 2026 to now",
  place: "Vadodara, Gujarat. Full-time",
};

export const education = {
  degree: "B.Tech, Computer Science Engineering",
  school: "Parul Institute of Technology, Vadodara",
  dates: "2022 to 2026",
  grade: "CGPA 7.82 / 10",
};

// The developer view is written for freelance clients. Everything below is
// about work that is live, so each line can be checked.
export const services = [
  ["Websites and web apps", "From a first landing page to a full platform with logins, dashboards and admin tools.", "purakam parcel"],
  ["Mobile apps", "One app for Android and iPhone with React Native, or a web app people install straight from the browser.", "purakam dayflow tictac"],
  ["Bookings and payments", "Time slots, live status updates and online payments through Razorpay, refunds included.", "purakam"],
  ["Dashboards and automation", "Your data in one clear screen, and scripts that take over the repetitive spreadsheet work.", "mindlytics ipl"],
].map(([name, text, ids]) => ({ name, text, proof: ids.split(" ").map((id) => projects[id]) }));

export const caseStudy = {
  ...projects.purakam,
  intro: "People book an electrician or an appliance repair in a time slot that suits them, and verified partners nearby pick up the job. I built the website, the mobile app and the system behind both.",
  features: [
    ["Three kinds of users", "Customers, partners and admins each see only what they should."],
    ["Payments and refunds", "Razorpay handles both. Prices are worked out on the server, so nobody can change them."],
    ["Live updates", "Job offers, booking changes and chat messages arrive as they happen."],
    ["Google sign-in", "People can join with one tap, or with an email and password."],
    ["Website and app", "One backend runs both, so they always show the same thing."],
    ["Tested", "124 automated tests check the booking, payment and security rules."],
  ],
};

export const deliveries = [
  { ...projects.parcel, need: "A city delivery service needs different tools for customers, delivery agents and admins.", built: "A dashboard for each of them, prices from the real road distance, and tracking to the doorstep with email updates. On the homepage, scrolling carries a parcel through a 3D city." },
  { ...projects.mindlytics, need: "People want to understand their mood, not fill in one more form or hand their feelings to strangers.", built: "A check-in that reads like one sentence, trends that show what better days share, and Takimo, a companion who answers to suit the mood. Everything written is encrypted before it's stored." },
];

// The DayFlow feature in the developer view. The QR code opens the live site.
export const installApp = {
  ...projects.dayflow,
  text: "Routines, spending and shared bills usually end up in three separate apps. DayFlow puts them in one, keeps the data on your own device and explains your numbers in plain sentences.",
  steps: [
    "Open the site in your phone's browser",
    "Add it to your home screen",
    "It opens full screen, like any other app",
  ],
  qr: { size: 29, path: "M0 0h7v1h-7zM8 0h4v1h-4zM18 0h1v1h-1zM22 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM16 1h1v1h-1zM19 1h1v1h-1zM22 1h1v1h-1zM28 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM10 2h1v1h-1zM12 2h2v1h-2zM15 2h5v1h-5zM22 2h1v1h-1zM24 2h3v1h-3zM28 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h1v1h-1zM14 3h3v1h-3zM18 3h1v1h-1zM22 3h1v1h-1zM24 3h3v1h-3zM28 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM8 4h2v1h-2zM12 4h3v1h-3zM16 4h3v1h-3zM22 4h1v1h-1zM24 4h3v1h-3zM28 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h2v1h-2zM11 5h1v1h-1zM13 5h3v1h-3zM19 5h2v1h-2zM22 5h1v1h-1zM28 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h7v1h-7zM8 7h2v1h-2zM11 7h1v1h-1zM14 7h1v1h-1zM17 7h1v1h-1zM19 7h1v1h-1zM0 8h1v1h-1zM4 8h1v1h-1zM6 8h14v1h-14zM21 8h5v1h-5zM28 8h1v1h-1zM0 9h1v1h-1zM2 9h2v1h-2zM8 9h1v1h-1zM10 9h1v1h-1zM17 9h2v1h-2zM22 9h7v1h-7zM1 10h4v1h-4zM6 10h2v1h-2zM12 10h4v1h-4zM18 10h1v1h-1zM20 10h1v1h-1zM23 10h2v1h-2zM28 10h1v1h-1zM1 11h1v1h-1zM3 11h3v1h-3zM8 11h1v1h-1zM11 11h1v1h-1zM13 11h1v1h-1zM15 11h3v1h-3zM20 11h3v1h-3zM25 11h1v1h-1zM27 11h2v1h-2zM1 12h1v1h-1zM3 12h4v1h-4zM10 12h1v1h-1zM13 12h1v1h-1zM17 12h1v1h-1zM19 12h3v1h-3zM27 12h1v1h-1zM0 13h2v1h-2zM8 13h2v1h-2zM11 13h1v1h-1zM13 13h2v1h-2zM16 13h1v1h-1zM18 13h1v1h-1zM22 13h7v1h-7zM1 14h1v1h-1zM4 14h4v1h-4zM12 14h1v1h-1zM16 14h2v1h-2zM25 14h2v1h-2zM28 14h1v1h-1zM2 15h1v1h-1zM7 15h1v1h-1zM10 15h1v1h-1zM12 15h1v1h-1zM14 15h1v1h-1zM17 15h4v1h-4zM23 15h2v1h-2zM27 15h2v1h-2zM1 16h1v1h-1zM3 16h2v1h-2zM6 16h1v1h-1zM9 16h2v1h-2zM13 16h5v1h-5zM19 16h1v1h-1zM21 16h1v1h-1zM23 16h1v1h-1zM27 16h1v1h-1zM0 17h1v1h-1zM2 17h3v1h-3zM10 17h2v1h-2zM21 17h5v1h-5zM27 17h2v1h-2zM3 18h1v1h-1zM5 18h6v1h-6zM12 18h4v1h-4zM17 18h1v1h-1zM22 18h1v1h-1zM26 18h1v1h-1zM28 18h1v1h-1zM3 19h2v1h-2zM7 19h7v1h-7zM15 19h3v1h-3zM19 19h2v1h-2zM23 19h1v1h-1zM27 19h2v1h-2zM0 20h2v1h-2zM3 20h1v1h-1zM5 20h2v1h-2zM10 20h2v1h-2zM13 20h1v1h-1zM17 20h1v1h-1zM20 20h6v1h-6zM28 20h1v1h-1zM8 21h4v1h-4zM13 21h2v1h-2zM16 21h1v1h-1zM19 21h2v1h-2zM24 21h1v1h-1zM28 21h1v1h-1zM0 22h7v1h-7zM8 22h1v1h-1zM12 22h1v1h-1zM16 22h2v1h-2zM19 22h2v1h-2zM22 22h1v1h-1zM24 22h3v1h-3zM28 22h1v1h-1zM0 23h1v1h-1zM6 23h1v1h-1zM9 23h1v1h-1zM11 23h1v1h-1zM14 23h1v1h-1zM17 23h1v1h-1zM20 23h1v1h-1zM24 23h1v1h-1zM27 23h2v1h-2zM0 24h1v1h-1zM2 24h3v1h-3zM6 24h1v1h-1zM8 24h1v1h-1zM10 24h1v1h-1zM12 24h5v1h-5zM18 24h8v1h-8zM27 24h2v1h-2zM0 25h1v1h-1zM2 25h3v1h-3zM6 25h1v1h-1zM10 25h2v1h-2zM13 25h1v1h-1zM17 25h3v1h-3zM21 25h1v1h-1zM27 25h1v1h-1zM0 26h1v1h-1zM2 26h3v1h-3zM6 26h1v1h-1zM10 26h4v1h-4zM15 26h1v1h-1zM18 26h1v1h-1zM20 26h2v1h-2zM25 26h4v1h-4zM0 27h1v1h-1zM6 27h1v1h-1zM11 27h1v1h-1zM13 27h4v1h-4zM20 27h4v1h-4zM25 27h1v1h-1zM27 27h2v1h-2zM0 28h7v1h-7zM8 28h4v1h-4zM14 28h1v1h-1zM20 28h2v1h-2zM23 28h3v1h-3zM27 28h1v1h-1z" },
};

// Where each skill was used. "exxat" is the job, the rest are project ids.
// A skill that isn't listed here still shows, just without a list behind it.
const usedIn = {
  "Data cleaning": "exxat refund ipl",
  EDA: "refund",
  "Hypothesis testing": "refund",
  "Data validation": "exxat refund",
  SQL: "exxat refund",
  MySQL: "exxat",
  "Azure Cosmos DB": "exxat",
  MongoDB: "parcel",
  "Power BI": "ipl superstore",
  DAX: "ipl superstore",
  "KPI definition": "refund",
  "Window functions": "refund",
  "Year-on-year analysis": "superstore",
  Matplotlib: "refund",
  XLOOKUP: "exxat",
  "INDEX-MATCH": "exxat",
  "Conditional formatting": "exxat",
  Python: "exxat refund ipl mindlytics",
  Pandas: "refund ipl",
  NumPy: "refund ipl",
  openpyxl: "exxat",
  JavaScript: "exxat parcel dayflow mindlytics",
  HTML: "mindlytics",
  CSS: "mindlytics",
  React: "parcel dayflow refiner",
  "React Native": "tictac purakam",
  Expo: "tictac purakam",
  "React Router": "parcel",
  Vite: "parcel dayflow",
  "Three.js": "parcel",
  Recharts: "dayflow",
  "Installable web apps": "dayflow",
  "Node.js": "parcel",
  Express: "parcel",
  Flask: "mindlytics purakam",
  FastAPI: "refiner purakam",
  "REST APIs": "parcel purakam",
  "Socket.IO": "purakam",
  "JWT login": "parcel",
  "Role-based access": "purakam parcel",
  PostgreSQL: "purakam",
  "Google Maps APIs": "parcel",
  Razorpay: "purakam",
  "Google sign-in": "purakam",
  "Git and GitHub": "parcel purakam mindlytics dayflow refund ipl",
  Postman: "purakam parcel mindlytics",
  pytest: "purakam",
  Vercel: "parcel dayflow tictac",
  Render: "purakam parcel mindlytics",
};

export const usesOf = (skill) =>
  (usedIn[skill]?.split(" ") ?? []).map((id) =>
    id === "exxat"
      ? { name: "Exxat", note: "My current job", href: "#experience" }
      : { name: projects[id].name, note: projects[id].tools?.slice(0, 3).join(", ") ?? "", logo: projects[id].logo, href: projects[id].live ?? projects[id].code ?? "#work" }
  );

export const roles = {
  data: {
    label: "Data",
    title: "BI & Data Analyst",
    intro:
      "Product Analyst at Exxat in Vadodara. I turn messy client data into checked, usable records with SQL, Python and Excel, and build Power BI dashboards that show what to do next.",
    main: pick("refund", "ipl", "superstore"),
    other: pick("mindlytics", "dayflow"),
    daily:
      "Day to day I investigate client data tickets with read-only SQL on MySQL and record counts from Azure Cosmos DB, and validate records in Excel.",
    skills: [
      ["Data analysis", "Data cleaning", "EDA", "Hypothesis testing", "Data validation", "KPI definition", "Ad-hoc reporting"],
      ["SQL and databases", "SQL", "MySQL", "Azure Cosmos DB", "Window functions", "Joins", "CTEs"],
      ["BI and charts", "Power BI", "DAX", "Year-on-year analysis", "Cross-filtering", "Matplotlib"],
      ["Excel", "XLOOKUP", "INDEX-MATCH", "VLOOKUP", "Conditional formatting"],
      ["Python and tools", "Python", "Pandas", "NumPy", "openpyxl", "JavaScript", "Git and GitHub", "Postman"],
    ],
    firstSkill: "Power BI",
  },
  dev: {
    label: "Dev",
    title: "Full Stack Developer",
    intro:
      "I'm a freelance developer in Vadodara, Gujarat. I build websites, booking platforms and mobile apps, and take them all the way to a live product. My latest client project, Purakam, takes bookings and online payments.",
    main: pick("parcel", "purakam", "dayflow", "mindlytics"),
    other: pick("refiner", "tictac", "refund", "ipl"),
    skills: [
      ["Languages", "JavaScript", "Python", "SQL", "HTML", "CSS"],
      ["Frontend and mobile", "React", "React Native", "Expo", "React Router", "Vite", "Three.js", "Recharts", "Installable web apps"],
      ["Backend", "Node.js", "Express", "Flask", "FastAPI", "REST APIs", "Socket.IO", "JWT login", "Role-based access"],
      ["Databases", "PostgreSQL", "MongoDB", "MySQL", "Azure Cosmos DB", "SQLAlchemy"],
      ["Integrations and tools", "Razorpay", "Google sign-in", "Google Maps APIs", "pytest", "Git and GitHub", "Postman", "Vercel", "Render"],
    ],
    firstSkill: "React",
  },
};

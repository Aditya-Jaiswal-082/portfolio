// Every project on the site. The "Projects Built" stat counts this list.
// liveDemo: null shows statusLabel (or "Not Deployed") instead of a demo button.
// githubRepo: null hides the Code button.

import mindlyticsImg from "../assets/mindlytics.jpg";
import parcelswiftImg from "../assets/parcelswift.jpg";
import finotesImg from "../assets/finotes.jpg";
import mytodoImg from "../assets/mytodo.jpg";
import ticgridtoeImg from "../assets/ticgridtoe.jpg";
import dayflowajImg from "../assets/dayflowaj.png";
import promptrefineImg from "../assets/promptrefine.svg";
import refundImg from "../assets/refund-analysis.svg";
import iplImg from "../assets/ipl-dashboard.svg";
import superstoreImg from "../assets/superstore-dashboard.svg";
import { profile } from "./profile";

export const projects = [
  {
    name: "Quick-Commerce Delivery & Refund Analysis",
    description: "Analysis of 100K orders from a public Kaggle dataset. Ruled out late delivery as a refund driver (p = 0.54) and sized wrong and missing items at 34% of refunds",
    techStack: ["Python", "Pandas", "SQL", "Excel"],
    categories: ["Data"],
    liveDemo: null,
    statusLabel: "📓 Data Analysis",
    githubRepo: `${profile.github}/delivery_refund`,
    image: refundImg,
  },
  {
    name: "IPL Batting Performance Dashboard",
    description: "Power BI dashboard summarising 305K runs across 1K+ matches (2008–2023), with 15,720 innings cleaned in Pandas and DAX measures for runs, sixes, and strike rate",
    techStack: ["Power BI", "DAX", "Python", "Pandas"],
    categories: ["Data"],
    liveDemo: null,
    statusLabel: "📊 Power BI Dashboard",
    githubRepo: `${profile.github}/IPL`,
    image: iplImg,
  },
  {
    name: "Superstore Sales Dashboard",
    description: "Interactive Power BI dashboard tracking $1.6M sales and $175K profit across 4 regions, with 2019 vs 2020 monthly trends",
    techStack: ["Power BI", "DAX"],
    categories: ["Data"],
    liveDemo: null,
    statusLabel: "📊 Power BI Dashboard",
    githubRepo: null,
    image: superstoreImg,
  },
  {
    name: "Mindlytics",
    description: "Mental wellness platform with a chatbot, mood and survey analysis, and personalized insights",
    techStack: ["Python", "Flask", "Jinja", "HTML", "CSS"],
    categories: ["Data", "Full Stack"],
    liveDemo: "https://mindlytics-1.onrender.com",
    githubRepo: `${profile.github}/Mindlytics-1`,
    image: mindlyticsImg,
  },
  {
    name: "Multi-Modal Prompt Refinement System - Prototype",
    description: "Full-stack prototype that turns raw text, image captions, or extracted document text into a structured AI prompt, with confidence scoring and open-question flagging",
    techStack: ["FastAPI", "Python", "Pydantic", "React", "Axios"],
    categories: ["Full Stack"],
    liveDemo: null,
    githubRepo: `${profile.github}/MultiModalRefiner`,
    image: promptrefineImg,
  },
  {
    name: "DayFlow AJ",
    description: "Local-first PWA that tracks routine, mood, notes, and money, with tap-to-explain insights and a shared-expense khata",
    techStack: ["React 18", "Vite", "Recharts", "PWA", "Context API"],
    categories: ["Data", "Frontend"],
    liveDemo: "https://dayflowaj.vercel.app/",
    githubRepo: `${profile.github}/DayFlowAJ`,
    image: dayflowajImg,
  },
  {
    name: "Parcel Swift",
    description: "City-wide parcel delivery web platform with distance-based pricing, order tracking, and role management",
    techStack: ["React", "Node.js", "MongoDB", "Express", "HTML", "CSS"],
    categories: ["Full Stack"],
    liveDemo: "https://parcelswift.vercel.app",
    githubRepo: `${profile.github}/parcel`,
    image: parcelswiftImg,
  },
  {
    name: "Tic-Grid-Toe",
    description: "Fun React Native tic-tac-toe game with smooth animations",
    techStack: ["React Native", "Expo", "JavaScript"],
    categories: ["Mobile"],
    liveDemo: "https://ticgridtoe.vercel.app",
    githubRepo: `${profile.github}/TicTacToeApp-Expo`,
    image: ticgridtoeImg,
  },
  {
    name: "Finotes",
    description: "Mobile note-taking app built with React Native and Expo",
    techStack: ["React Native", "Expo", "JavaScript"],
    categories: ["Mobile"],
    liveDemo: null,
    githubRepo: `${profile.github}/Finotes`,
    image: finotesImg,
  },
  {
    name: "MY-TO-DO",
    description: "Simple to-do list for adding, completing, and removing tasks, in plain JavaScript",
    techStack: ["HTML", "CSS", "JavaScript"],
    categories: ["Frontend"],
    liveDemo: null,
    githubRepo: `${profile.github}/MY-TO-DO`,
    image: mytodoImg,
  },
];

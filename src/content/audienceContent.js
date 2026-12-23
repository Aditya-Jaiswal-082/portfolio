// Powers the Dev/Data switch in the Navbar. Same page, same URL: the switch
// swaps this text and reorders the skills and projects.

export const audienceContent = {
  dev: {
    heroSubtitle: "Full Stack Developer | Data Analyst",
    heroTagline:
      "Shipping full-stack products and deployments with React, Node.js, and modern tooling — with the Python and SQL chops to make sense of the data behind them",
    footerTagline: "Full Stack Developer building and deploying web apps with React, Node.js, and Python",

    aboutSubtitle: "Full Stack Developer | Product Analyst at Exxat | Problem Solver",
    aboutDescription:
      "Computer Science Engineering graduate who builds and deploys full-stack " +
      "applications end-to-end — React front ends, Node.js and Flask backends, and " +
      "cloud deployment on Render and Vercel. At Exxat I write the JavaScript and " +
      "Python automation that validates client data, so I'm just as comfortable a " +
      "layer down, working with the raw data behind a product.",

    skillsOrder: ["Frontend", "Backend", "DevOps & Deployment", "Data Science & Analytics"],

    projectsOrder: [
      "Parcel Swift",
      "DayFlow AJ",
      "Mindlytics",
      "Multi-Modal Prompt Refinement System - Prototype",
      "Tic-Grid-Toe",
      "Finotes",
      "MY-TO-DO",
      "Quick-Commerce Delivery & Refund Analysis",
      "IPL Batting Performance Dashboard",
      "Superstore Sales Dashboard",
    ],

    // Projects not listed here keep their default description.
    projectDescriptions: {
      "Mindlytics": "Full-stack mental wellness platform — Flask and Python backend, Jinja templates, secure login, and a chatbot",
      "DayFlow AJ": "Local-first PWA built with React 18, Vite, and Context API — tracks routine, mood, and money with a shared-expense khata and tap-to-explain UI",
    },
  },
  data: {
    heroSubtitle: "BI & Data Analyst | Product Analyst at Exxat",
    heroTagline:
      "Turning raw data into clear insights with Python, SQL, Power BI, and Excel — and automating the slow parts along the way",
    footerTagline: "BI & Data Analyst turning raw data into clean datasets, dashboards, and decisions",

    aboutSubtitle: "BI & Data Analyst | Product Analyst at Exxat | Problem Solver",
    aboutDescription:
      "Product Analyst at Exxat, using Python, SQL (MySQL, Azure Cosmos DB), and Excel " +
      "to prepare client data and resolve tickets. I build Power BI dashboards with DAX " +
      "and automate repetitive checks: my scripts cut estimated effort by ~69% on " +
      "~80,000 records. I'm a Computer Science Engineering graduate, so I can also " +
      "build and deploy the applications around the data.",

    skillsOrder: ["Data Science & Analytics", "Backend", "Frontend", "DevOps & Deployment"],

    projectsOrder: [
      "Quick-Commerce Delivery & Refund Analysis",
      "IPL Batting Performance Dashboard",
      "Superstore Sales Dashboard",
      "DayFlow AJ",
      "Mindlytics",
      "Multi-Modal Prompt Refinement System - Prototype",
      "Parcel Swift",
      "Tic-Grid-Toe",
      "Finotes",
      "MY-TO-DO",
    ],

    projectDescriptions: {
      "Mindlytics": "Mental wellness platform that analyzes mood data and survey responses in Python, gives personalized insights, and charts wellness trends over time",
      "Multi-Modal Prompt Refinement System - Prototype": "Rule-based pipeline that sorts unstructured text into structured fields, with confidence scoring and flags for missing information",
      "DayFlow AJ": "Personal analytics PWA — tracks routine, mood, and spending, then surfaces tap-to-explain insights: trends, weekday patterns, and month-over-month change",
    },
  },
};

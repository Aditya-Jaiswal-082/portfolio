// src/content/audienceContent.js
// Two positioning variants of the same portfolio: one tuned for
// Data/BI recruiters, one tuned for dev clients. The toggle in the
// Navbar (and the /data route) swap between these — nothing is ever
// hidden, only reordered/reworded.

export const audienceContent = {
  data: {
    heroSubtitle: "Data Analyst | BI Developer",
    heroTagline:
      "Turning raw, unstructured data into clean datasets, dashboards, and decisions",
    aboutSubtitle: "Data Analyst | BI Developer | Turning Data Into Decisions",
    aboutDescription:
      "Computer Science graduate specializing in Big Data Analytics, with " +
      "hands-on experience turning raw, unstructured data into clean " +
      "datasets and actionable dashboards. Also full-stack capable — I " +
      "build the applications and pipelines that generate the data I " +
      "analyze, using Python, SQL, and BI tools to support data-driven " +
      "decisions.",
    skillsOrder: [
      "Data Analysis",
      "BI & Visualization",
      "Databases",
      "Data Pipelines & Tools",
      "Frontend",
      "Backend",
    ],
    seoTitle: "Aditya Jaiswal | Data Analyst & BI Developer",
    seoDescription:
      "Computer Science graduate specializing in Big Data Analytics. " +
      "Skilled in Python, SQL, Power BI, and the full analytics workflow " +
      "— data collection, cleaning, EDA, visualization, and reporting.",
  },
  dev: {
    heroSubtitle: "Full Stack Web Developer | Data Analyst",
    heroTagline:
      "Building creative, performance-driven digital solutions with modern technologies",
    aboutSubtitle: "Full Stack Developer | Data Analyst | Problem Solver",
    aboutDescription:
      "Detail-oriented Computer Science graduate specializing in " +
      "full-stack web development — building responsive, user-focused " +
      "applications end-to-end, from React front ends to Node.js and " +
      "Flask backends. Also skilled in Python and SQL, so I can build " +
      "the product and make sense of the data it generates.",
    skillsOrder: [
      "Frontend",
      "Backend",
      "Data Analysis",
      "BI & Visualization",
      "Databases",
      "Data Pipelines & Tools",
    ],
    seoTitle: "Aditya Jaiswal | Full Stack Developer",
    seoDescription:
      "Full Stack Web Developer specializing in React, Node.js, MongoDB, " +
      "and Python. Building modern, responsive web applications end-to-end.",
  },
};

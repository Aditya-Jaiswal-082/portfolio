// Work history, newest first. start and end are "YYYY-MM"; end: null means
// it is your current job. The "Months Experience" stat is worked out from these.

export const experiences = [
  {
    title: "Product Analyst",
    company: "Exxat, Vadodara",
    duration: "Mar 2026 – Present",
    start: "2026-03",
    end: null,
    description: [
      "Cut estimated effort by ~69% (~32 to ~10 working days) on ~80,000 mapping and attribute records with reusable JavaScript validation scripts",
      "Raised mapping throughput by 40% with a Python (openpyxl) script that standardises client Excel workbooks",
      "Added 14 automated checks and a sheet that flags ambiguous entries, reducing manual review",
      "Investigate client data tickets with read-only SQL on MySQL and record counts from Azure Cosmos DB",
      "Meet a 14-working-day SLA on ~80–90% of client onboarding tickets",
    ],
  },
  {
    title: "Asst. Manager",
    company: "Gita Online Service, Tata Play service center",
    duration: "Mar 2024 – Aug 2024",
    start: "2024-03",
    end: "2024-08",
    description: [
      "Managed customer queries and coordinated with tech team for timely service delivery",
      "Handled service operations, inventory management, and daily operational reports",
      "Improved customer satisfaction scores through efficient problem resolution",
    ],
  },
];

const monthNumber = (value) => {
  const [year, month] = value.split("-").map(Number);
  return year * 12 + month;
};

const now = new Date();
const thisMonth = now.getFullYear() * 12 + now.getMonth() + 1;

// A finished job counts its last month; the current month isn't counted yet.
export const experienceMonths = experiences.reduce(
  (total, { start, end }) =>
    total + (end ? monthNumber(end) + 1 : thisMonth) - monthNumber(start),
  0
);

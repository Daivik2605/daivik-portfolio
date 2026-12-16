export const personal = {
  name: "Daivik Pelathur",
  title: "Data Analyst",
  location: "Toronto, ON",
  email: "daivikpelathur.career@gmail.com",
  phone: "+1 (647) 459-0245",
  linkedin: "https://linkedin.com/in/daivik-pelathur",
  github: "https://github.com/Daivik2605",
  tagline: "I turn messy data into numbers people can trust, using SQL, Tableau, Power BI and Python.",
  bio: "I'm a Data Analyst in Toronto. At O'land Stations I build Tableau dashboards that track event KPIs for senior leadership, and Python tools that save over 4 hours on every impact report. I care about getting the number right: I check my own work, and when I find a mistake I fix it and write down what changed.",
  available: true,
};

// The first 7 also appear in the hero.
export const skills = [
  "SQL",
  "Tableau",
  "Power BI",
  "Python",
  "Excel",
  "PostgreSQL",
  "pandas",
  "DAX",
  "Power Query",
  "Git / GitHub",
];

export type Project = {
  id: string;
  title: string;
  category: string;
  categoryColor: "amber" | "green" | "blue" | "purple";
  status: "completed" | "progress";
  summary: string;
  problem: string;
  approach: string;
  outcome: string;
  metrics: { value: string; label: string }[];
  stack: string[];
  pipeline: string[];
  github?: string; // leave out when there is no public repo
  role: string;
};

// Every number here must match the project's README or files, and the resume.
export const projects: Project[] = [
  {
    id: "revenue-churn-dashboard",
    title: "Customer Revenue & Churn Dashboard",
    category: "Power BI · Dashboard",
    categoryColor: "amber",
    status: "completed",
    summary: "Two Power BI dashboards showing where a software company's revenue is at risk and which clients need attention first. Built on a fictional 160-client dataset.",
    problem: "Sales, customer success, support and product usage data sat in separate sheets with misspelled categories, numbers stored as text, duplicates and missing values. Leadership needed to see how much revenue was at risk, and why.",
    approach: "Cleaned and joined the data in Power Query, logging each data issue and how I handled it. Contradictory records were flagged, and blanks were treated as unknown, not zero. Then wrote DAX measures for recurring revenue, churn, adoption and support, and built an Executive Overview for leadership and a Client Health page for customer success.",
    outcome: "$1.58M of $7.65M in current annual recurring revenue (20.7%) was at risk, and 24 of the 29 churned clients left in the first ten months of 2026. App adoption fell from 61% for active clients to 49% for at-risk and 40% for churned. Onboarding had stalled for 28% of at-risk clients, against 3% of active ones. I recommended assigning account managers to the largest unassigned at-risk clients and contacting those with stalled onboarding first.",
    metrics: [
      { value: "$7.65M", label: "Current recurring revenue" },
      { value: "20.7%", label: "Revenue at risk" },
      { value: "160", label: "Clients analysed" },
    ],
    stack: ["Power BI", "DAX", "Power Query", "Excel"],
    pipeline: ["Raw Excel", "Power Query Clean", "Data Issue Log", "DAX Measures", "Dashboards"],
    role: "Case study",
  },
  {
    id: "olist-ecommerce",
    title: "E-commerce Sales Analysis (Olist)",
    category: "SQL · Analysis",
    categoryColor: "green",
    status: "completed",
    summary: "18 business questions answered in PostgreSQL on 99K Brazilian marketplace orders: revenue, repeat customers, delivery and sellers.",
    problem: "What drives revenue on an online marketplace, do customers come back, and what makes them leave bad reviews?",
    approach: "Built a PostgreSQL schema with primary and foreign keys across 9 related tables, then used CTEs, window functions, and cohort and RFM analysis. I later re-audited my own published work and fixed a join that inflated average order value by about 28% and a customer key that overstated repeat buyers. Every correction is documented in the README.",
    outcome: "Delivered orders brought in R$15.42M, but only 3.0% of customers ever bought again. Late delivery hurts most: orders 8 or more days late average 1.7 stars, against 4.2 to 4.3 for on-time orders. Big spenders who haven't bought in about 11 months account for 40% of revenue, which makes them the natural target for a win-back campaign.",
    metrics: [
      { value: "R$15.42M", label: "Revenue analysed" },
      { value: "3.0%", label: "Repeat customers" },
      { value: "99K", label: "Orders" },
    ],
    stack: ["PostgreSQL", "SQL", "CTEs", "Window Functions"],
    pipeline: ["Raw CSVs", "PostgreSQL Schema", "Validation Checks", "SQL Analysis", "Findings"],
    github: "https://github.com/Daivik2605/Ecommerce-SQL-Analysis",
    role: "Personal project",
  },
  {
    id: "superstore",
    title: "Superstore Sales & Profit Analysis",
    category: "Tableau · SQL",
    categoryColor: "blue",
    status: "progress",
    summary: "SQL analysis and Tableau charts showing where a US retailer makes and loses money. The final dashboards are in progress.",
    problem: "The store sells $2.30M, but not all of those sales are profitable. Which states, regions and products lose money?",
    approach: "Wrote 15 SQL analyses covering executive, regional and product views, rebuilt them as Tableau charts, and checked the chart numbers against the SQL results.",
    outcome: "Ten US states ran at a combined loss of $98K, with Texas alone losing $25.7K. The Central region's margin (7.9%) was about half of the West's (14.9%), and Tables lost $17.7K. I'm now combining the charts into dashboards.",
    metrics: [
      { value: "$2.30M", label: "Sales analysed" },
      { value: "10", label: "Loss-making states" },
      { value: "15", label: "SQL analyses" },
    ],
    stack: ["Tableau", "PostgreSQL", "SQL", "LOD Expressions"],
    pipeline: ["Sales Data", "SQL Analysis", "Tableau Charts", "Check vs SQL", "Dashboards"],
    github: "https://github.com/Daivik2605/superstore-sql-tableau-analysis",
    role: "Personal project",
  },
  {
    id: "stock-explorer",
    title: "Stock Explorer: Market Data & Risk App",
    category: "Python · App",
    categoryColor: "purple",
    status: "completed",
    summary: "A Streamlit app that turns US stock data into return, volatility and drawdown metrics with interactive charts.",
    problem: "A price chart alone doesn't show how risky a stock has been. I wanted return and risk side by side for any US ticker.",
    approach: "Started from an official Polygon.io tutorial, then extended it: pandas and NumPy calculate total return, yearly growth (CAGR), volatility, maximum drawdown and 50/200-day moving averages from the market data API.",
    outcome: "A working app with company, quote and historical views. Along the way I fixed a flaw that showed the user's API key in error messages, replaced raw error traces with clear messages, and pinned package versions after a conflict crashed fresh installs.",
    metrics: [
      { value: "3", label: "Views" },
      { value: "CAGR", label: "Yearly growth" },
      { value: "Drawdown", label: "Worst fall from peak" },
    ],
    stack: ["Python", "pandas", "Streamlit", "REST API", "NumPy"],
    pipeline: ["Market Data API", "pandas Clean", "Risk Metrics", "Interactive Charts"],
    github: "https://github.com/Daivik2605/Polygon-StockApp",
    role: "Personal project",
  },
  {
    id: "aequitas-fin",
    title: "Aequitas-Fin: Financial Report Q&A",
    category: "Python · AI",
    categoryColor: "green",
    status: "progress",
    summary: "A prototype that answers plain-English questions about CIBC's FY2024 financial reports and retrieves the source file and page.",
    problem: "Key figures are buried in long PDF reports, and simple text extraction often separates a number from its row label.",
    approach: "Compared 4 ways of reading the PDFs on 8 known financial figures before choosing one, then stored the text in a vector database so questions can be matched to the right passages.",
    outcome: "Layout-aware parsing kept 7 of 8 figures linked to their row labels, against 4 of 8 for fast text extraction. Next step: measuring answer accuracy on a hand-built question set.",
    metrics: [
      { value: "7 of 8", label: "Figures kept intact" },
      { value: "4 of 8", label: "With fast extraction" },
      { value: "5", label: "CIBC reports" },
    ],
    stack: ["Python", "LangGraph", "Qdrant", "Ollama"],
    pipeline: ["PDF Reports", "Layout Parsing", "Embeddings", "Vector Search", "Answer"],
    github: "https://github.com/Daivik2605/Aequitas-Fin",
    role: "Personal project",
  },
];

export const education = [
  {
    degree: "Graduate Certificate in AI & Machine Learning",
    school: "Lambton College",
    location: "Toronto, ON",
    period: "2024 – 2025",
    gpa: "3.25 / 4.0",
    color: "amber",
  },
  {
    degree: "BTech in Computer Science Engineering",
    school: "SRM Institute of Science and Technology",
    location: "India",
    period: "2019 – 2023",
    gpa: "8.97 / 10.0",
    color: "blue",
  },
];

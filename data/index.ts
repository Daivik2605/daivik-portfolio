// Content mirrors "Data Analyst Resume.docx". Change the resume first, then this file.
export const personal = {
  name: "Daivik Pelathur",
  title: "Data Analyst",
  location: "Toronto, ON",
  workPermit: "Open Work Permit",
  email: "daivikpelathur.career@gmail.com",
  linkedin: "https://linkedin.com/in/daivik-pelathur",
  github: "https://github.com/Daivik2605",
  summary: "Tableau Certified Data Analyst skilled in SQL (CTEs, window functions), Python and Power BI. As the only technical team member at O'land Stations in Toronto, I built 20+ reports and Tableau KPI dashboards for senior leadership, plus a self-serve Python tool that saves 4+ hours per impact report and catches calculation errors before they reach stakeholders. I've built 15+ Power BI dashboards and reconcile every visual against the source SQL.",
};

export const skills = [
  { group: "SQL", items: "PostgreSQL, MySQL, CTEs, window functions (LAG, running totals, ranking), joins, aggregations" },
  { group: "Visualization & BI", items: "Power BI, Tableau Certified (calculated fields, table calculations, maps, dashboards), Excel (pivot tables, lookups)" },
  { group: "Programming", items: "Python (pandas, NumPy, requests), Streamlit, REST APIs, FastAPI" },
  { group: "Analytics", items: "Data Cleaning, Data Validation, KPI Reporting, Time-Series Analysis, Requirements Gathering, Stakeholder Communication, Google Analytics, SEO, AEO" },
  { group: "Tools", items: "Git/GitHub, VS Code, Claude, Cursor, Azure Databricks, Docker, BigQuery, Cloudflare Pages, HubSpot, monday.com" },
];

export const languages = "English: Fluent (CELPIP 10, Jan 2026) · French: Intermediate (TEF Canada in progress)";

export const experience = [
  {
    role: "Data Analyst",
    company: "O'land Stations",
    location: "Toronto, Canada",
    period: "March 2026 – Present",
    bullets: [
      "Analyzed station-level usage data in Excel across 20+ events to identify peak periods, station utilization and event-to-event differences, giving clients insights to plan future events.",
      "Built 20+ client impact reports and internal Tableau dashboards tracking litres dispensed, plastic bottles avoided and CO₂ avoided.",
      "Automated impact reporting in Python, cutting preparation from 4–5 hours to under 20 minutes, and built a self-serve tool for staff to generate metrics and charts.",
      "Caught recurring AI-generated errors in dates, bottle counts and unit conversions, then built validation checks that flag unit mismatches, missing or negative readings and totals that don't reconcile.",
      "Rebuilt the company website as a bilingual Next.js site, replacing Squarespace and Typeform to save nearly $1,000 a year, and linked its forms to HubSpot and monday.com to track every quote request.",
      "Prototyped an LLM extraction pipeline using the Claude API to pull metrics from historical report PDFs, validate them against known formulas and load structured data into BigQuery.",
    ],
  },
  {
    role: "Data Analyst Intern (Work-Integrated Learning)",
    company: "Lambton College",
    location: "Toronto",
    period: "Sept 2025 – Dec 2025",
    bullets: [
      "Analyzed 80,000 simulated e-commerce orders in Python and Power BI, and compared four ML models to forecast demand.",
      "Delivered 12 weekly data and AI case studies for simulated clients, building Python analyses, ML models and Power BI dashboards.",
    ],
  },
  {
    role: "Packaged App Developer (Azure Databricks)",
    company: "Accenture",
    location: "India",
    period: "November 2023 – May 2024",
    bullets: [
      "Completed Accenture's Azure Databricks training, building ETL pipelines in PySpark and Spark SQL to clean, join and aggregate data into query-ready tables.",
      "Wrote SQL using CTEs, window functions and aggregations, and added data quality checks for row counts, nulls and duplicates.",
    ],
  },
  {
    role: "Data Analyst Intern",
    company: "Sumeru Global Technologies",
    location: "India",
    period: "June – July 2022",
    bullets: [
      "Designed Power BI dashboards tracking project and employee KPIs for internal teams.",
      "Analyzed internal project and HR data in Excel, cleaning it and using PivotTables and lookups to answer team questions.",
    ],
  },
];

export const certifications = [
  { name: "Salesforce Certified Tableau Desktop Foundations", detail: "Credential ID: 8183259", date: "October 2026" },
  { name: "Certified Entry Level Python Programmer", detail: "Python Institute", date: "July 2023" },
];

export type Project = {
  id: string;
  title: string;
  stack: string[];
  year: string;
  bullets: string[];
  github?: string; // leave out when there is no public repo
};

export const projects: Project[] = [
  {
    id: "revenue-churn-dashboard",
    title: "Client Health Dashboard",
    stack: ["Power BI"],
    year: "2026",
    bullets: [
      "Built a 2-page Power BI report showing where a SaaS company's revenue and churn risk sit, from 160 client records merged and cleaned in Power Query.",
      "Wrote 31 DAX measures and 5 calculated columns, covering ARR at risk, churn rate, adoption and SLA compliance, plus dynamic titles and a field parameter to switch views by region, channel or plan.",
      "Found that $1.58M (20.7%) of $7.65M in annual recurring revenue was at risk, and that 24 of 29 churned clients left in 2026.",
      "Showed that onboarding had stalled for 59% of churned and 28% of at-risk clients versus 3% of active ones, and recommended prioritizing at-risk accounts with stalled onboarding.",
    ],
  },
  {
    id: "superstore",
    title: "Superstore Sales & Profit Analysis",
    stack: ["Tableau"],
    year: "2026",
    bullets: [
      "Built 2 linked Tableau dashboards, an executive overview and a profit-leak analysis, on 9,994 US retail order lines ($2.3M in sales).",
      "Found that order lines discounted above 20% were only 14% of lines but lost a net $135K, while the remaining lines earned a 21.8% margin.",
      "Furniture sales grew 37% from 2023 to 2026 while its profit fell 45%, a decline hidden by the company's 89% overall profit growth.",
      "Created 12 calculated fields, 2 parameters and 7 actions, so users can set a discount cap, click any year, state or category to filter, and compare years side by side.",
    ],
    github: "https://github.com/Daivik2605/superstore-sql-tableau-analysis",
  },
  {
    id: "aequitas-fin",
    title: "Aequitas-Fin: Financial Report Q&A Tool",
    stack: ["Python", "Qdrant", "LLMs"],
    year: "2026",
    bullets: [
      "Building a retrieval-augmented generation (RAG) prototype that answers plain-English questions about CIBC's FY2024 financial reports with source citations; benchmarked 4 PDF parsing setups on 8 known figures and chose the one that kept 7 of 8 values correctly linked.",
    ],
    github: "https://github.com/Daivik2605/Aequitas-Fin",
  },
  {
    id: "olist-ecommerce",
    title: "E-commerce Sales Analysis (Olist)",
    stack: ["SQL"],
    year: "2025",
    bullets: [
      "Built a PostgreSQL schema with primary/foreign keys, cleaning and validation scripts for 99K orders across 9 related tables, and answered 18 business questions using CTEs, window functions (LAG, LEAD, NTILE, DENSE_RANK) and cohort/RFM analysis.",
      "Found R$15.42M in revenue from 96,469 delivered orders (average order value R$159.86) and showed that only 3.0% of customers ever buy again, driving 5.6% of revenue; 8+-day late deliveries average 1.7 stars vs about 4.2–4.3 for on-time.",
      "Re-audited my own published analysis and fixed a join fan-out that inflated AOV by ~28%, a customer-key error that overstated repeat buyers 3×, and a currency error; documented every correction publicly.",
    ],
    github: "https://github.com/Daivik2605/Ecommerce-SQL-Analysis",
  },
  {
    id: "stock-explorer",
    title: "Stock Explorer: Market Data & Risk Analytics App",
    stack: ["Python", "pandas", "NumPy", "Streamlit", "REST APIs"],
    year: "2025",
    bullets: [
      "Built a Streamlit app in Python that pulls company, quote and daily price data from the Massive (Polygon.io) REST API and uses pandas and NumPy to calculate total return, CAGR, annualised volatility, max drawdown and 50/200-day moving averages, with interactive price and drawdown charts.",
      "Found and fixed a security flaw that exposed the user's API key on screen in error messages: moved authentication into request headers and built one error handler that maps API failures (401/403/404/429) to clear user-facing messages while logging details only on the server side.",
      "Diagnosed a crash on fresh installs caused by unpinned dependencies (a NumPy and pyarrow version conflict), pinned exact package versions so installs are reproducible, and migrated financials from a retired endpoint to the new income-statements API.",
    ],
    github: "https://github.com/Daivik2605/Polygon-StockApp",
  },
];

export const education = [
  {
    degree: "Post Graduate Diploma, Artificial Intelligence and Machine Learning",
    school: "Lambton College",
    location: "Toronto",
    period: "2024 – 2026",
    gpa: "3.25 / 4.0",
    color: "amber",
  },
  {
    degree: "B.Tech, Computer Science Engineering Specialization in Big Data Analytics",
    school: "SRM University",
    location: "India",
    period: "2019 – 2023",
    gpa: "8.97 / 10",
    color: "blue",
  },
];

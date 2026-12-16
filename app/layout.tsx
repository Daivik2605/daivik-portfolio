import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daivik Pelathur — Data Analyst",
  description: "Data Analyst in Toronto working with SQL, Tableau, Power BI and Python.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daivik Pelathur — Data Analyst",
  description: "Tableau Certified Data Analyst in Toronto working with SQL, Python and Power BI.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

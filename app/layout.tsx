import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daivik Pelathur — Data Engineer",
  description: "Data Engineer based in Toronto. I build pipelines and analytics systems that turn chaos into clarity.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { personal } from "@/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Experience", "Projects", "Certifications", "Skills", "Education", "Contact"];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#111]/90 backdrop-blur-md border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="font-['Syne'] text-white font-700 text-lg tracking-tight hover:text-[#EF9F27] transition-colors"
        >
          DP
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            l === "Contact" ? (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="text-sm px-5 py-2 rounded-full bg-[#EF9F27] text-[#111] font-semibold hover:bg-[#d4891e] transition-colors"
              >
                {l}
              </a>
            ) : (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="text-sm text-white/50 hover:text-white transition-colors"
              >
                {l}
              </a>
            )
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white/60 hover:text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div className="w-5 h-0.5 bg-current mb-1 transition-all" />
          <div className="w-5 h-0.5 bg-current mb-1 transition-all" />
          <div className="w-5 h-0.5 bg-current transition-all" />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#1a1a1a] border-t border-white/5 px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="text-sm text-white/60 hover:text-white transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {l}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

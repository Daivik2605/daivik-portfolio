"use client";
import Image from "next/image";
import { personal, skills } from "@/data";
import { MapPin, ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden bg-[#111]">
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />
      {/* Amber glow top right */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#EF9F27]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 pt-24 pb-16 w-full">
        <div className="flex flex-col-reverse md:flex-row items-center md:items-start gap-12 md:gap-16">

          {/* Text */}
          <div className="flex-1 text-center md:text-left">
            {/* Status badge */}
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-sm text-white/40">Open to work · {personal.location}</span>
            </div>

            <h1 className="font-['Syne'] text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-4">
              {personal.name}
            </h1>

            <p className="text-2xl md:text-3xl text-[#EF9F27] font-['Syne'] font-medium mb-6">
              {personal.title}
            </p>

            <p className="text-white/45 text-base md:text-lg leading-relaxed max-w-xl mb-8">
              I like hard problems — the kind where the data is messy, the requirements are unclear, and you have to figure it out anyway. I build pipelines and analytics systems that turn chaos into clarity.
            </p>

            {/* Skill pills */}
            <div className="flex flex-wrap gap-2 mb-10 justify-center md:justify-start">
              {skills.slice(0, 7).map((s) => (
                <span
                  key={s}
                  className="text-xs px-3 py-1.5 rounded-full border border-white/10 text-white/50 hover:border-[#EF9F27]/40 hover:text-white/70 transition-all"
                >
                  {s}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              <a
                href="#contact"
                className="px-6 py-3 rounded-full bg-[#EF9F27] text-[#111] text-sm font-semibold hover:bg-[#d4891e] transition-colors"
              >
                Get in touch
              </a>
              <a
                href="#projects"
                className="px-6 py-3 rounded-full border border-white/15 text-white/60 text-sm hover:border-white/30 hover:text-white transition-all"
              >
                View projects
              </a>
            </div>
          </div>

          {/* Photo */}
          <div className="flex-shrink-0">
            <div className="relative w-64 h-80 md:w-80 md:h-[420px]">
              {/* Amber accent frame */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-[#EF9F27]/30 to-transparent" />
              <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/10">
                <Image
                  src="/daivik.jpg"
                  alt="Daivik Pelathur"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
            </div>
          </div>

        </div>

        {/* Scroll hint */}
        <div className="flex justify-center md:justify-start mt-16">
          <a href="#projects" className="flex flex-col items-center gap-2 text-white/20 hover:text-white/40 transition-colors">
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <ArrowDown size={14} className="animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}

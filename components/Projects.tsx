"use client";
import { useState } from "react";
import Link from "next/link";
import { projects } from "@/data";
import { ArrowRight } from "lucide-react";

const colorMap: Record<string, { bg: string; text: string; border: string }> = {
  amber: { bg: "bg-amber-950/40", text: "text-amber-400", border: "border-amber-800/40" },
  green: { bg: "bg-emerald-950/40", text: "text-emerald-400", border: "border-emerald-800/40" },
  blue: { bg: "bg-blue-950/40", text: "text-blue-400", border: "border-blue-800/40" },
  purple: { bg: "bg-purple-950/40", text: "text-purple-400", border: "border-purple-800/40" },
};

type FilterType = "all" | "completed" | "progress";

export default function Projects() {
  const [filter, setFilter] = useState<FilterType>("all");

  const filtered = filter === "all" ? projects : projects.filter((p) => p.status === filter);

  return (
    <section id="projects" className="py-24 bg-[#111]">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs text-white/30 uppercase tracking-widest mb-3">Work</p>
            <h2 className="font-['Syne'] text-4xl md:text-5xl font-bold text-white">Projects</h2>
          </div>

          {/* Filter tabs */}
          <div className="flex gap-2">
            {(["all", "completed", "progress"] as FilterType[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`text-xs px-4 py-2 rounded-full border transition-all capitalize ${
                  filter === f
                    ? "bg-white text-[#111] border-white font-semibold"
                    : "border-white/15 text-white/40 hover:border-white/30 hover:text-white/70"
                }`}
              >
                {f === "progress" ? "In progress" : f === "all" ? "All" : "Completed"}
              </button>
            ))}
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((project) => {
            const c = colorMap[project.categoryColor] || colorMap.amber;
            return (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className={`group relative border rounded-2xl p-6 flex flex-col gap-4 transition-all duration-200 hover:-translate-y-1 hover:border-white/20 ${
                  project.status === "progress"
                    ? "border-white/8 bg-white/[0.02] border-dashed"
                    : "border-white/10 bg-white/[0.03]"
                }`}
              >
                {/* Card header */}
                <div className="flex items-center justify-between">
                  <span className={`text-xs px-3 py-1 rounded-full border ${c.bg} ${c.text} ${c.border}`}>
                    {project.category}
                  </span>
                  <div className="flex items-center gap-2">
                    {project.status === "completed" ? (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-950/40 text-emerald-400 border border-emerald-800/40 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        Completed
                      </span>
                    ) : (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-blue-950/40 text-blue-400 border border-blue-800/40">
                        In progress
                      </span>
                    )}
                    <ArrowRight
                      size={14}
                      className="text-white/20 group-hover:text-[#EF9F27] group-hover:translate-x-0.5 transition-all"
                    />
                  </div>
                </div>

                {/* Title & summary */}
                <div>
                  <h3 className="font-['Syne'] text-lg font-semibold text-white mb-2 group-hover:text-[#EF9F27] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-white/40 leading-relaxed">{project.summary}</p>
                </div>

                {/* Stack tags */}
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {project.stack.slice(0, 4).map((s) => (
                    <span key={s} className="text-xs px-2.5 py-1 rounded-full border border-white/8 text-white/30">
                      {s}
                    </span>
                  ))}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

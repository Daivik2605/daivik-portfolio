import { projects } from "@/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, GitFork, ArrowRight } from "lucide-react";
import type { Metadata } from "next";

// ─── colour tokens (mirrors Projects.tsx) ────────────────────────────────────
const colorMap: Record<string, { bg: string; text: string; border: string }> = {
  amber:  { bg: "bg-amber-950/40",   text: "text-amber-400",   border: "border-amber-800/40"   },
  green:  { bg: "bg-emerald-950/40", text: "text-emerald-400", border: "border-emerald-800/40" },
  blue:   { bg: "bg-blue-950/40",    text: "text-blue-400",    border: "border-blue-800/40"    },
  purple: { bg: "bg-purple-950/40",  text: "text-purple-400",  border: "border-purple-800/40"  },
};

// Static export: pre-generate every project route at build time
export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

// Unknown ids → 404, not a dynamic render
export const dynamicParams = false;

// Per-page <title> and <meta description>
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) return {};
  return {
    title: `${project.title} — Daivik Pelathur`,
    description: project.summary,
  };
}

// ─── page ─────────────────────────────────────────────────────────────────────
// Next.js 16: params is a Promise — must be awaited
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) notFound();

  const c = colorMap[project.categoryColor] ?? colorMap.amber;
  const isSoon = project.status === "soon";

  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const prev = projects[currentIndex - 1];
  const next = projects[currentIndex + 1];

  return (
    <main className="min-h-screen bg-[#111]">

      {/* ── Sticky top bar ─────────────────────────────────────────────── */}
      <div className="border-b border-white/6 bg-[#111]/90 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/#projects"
              className="text-sm text-white/35 hover:text-white transition-colors flex items-center gap-1.5 flex-shrink-0"
            >
              <ArrowLeft size={13} />
              Projects
            </Link>
            <span className="text-white/15">/</span>
            <span className="text-sm text-white/50 truncate">{project.title}</span>
          </div>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs px-4 py-1.5 rounded-full border border-white/10 text-white/40 hover:border-white/25 hover:text-white transition-all flex-shrink-0 ml-4"
          >
            <GitFork size={12} />
            GitHub
          </a>
        </div>
      </div>

      {/* ── Hero ───────────────────────────────────────────────────────── */}
      <div className="bg-[#111] pt-12 pb-12 border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          {/* Badges */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className={`text-xs px-3 py-1 rounded-full border ${c.bg} ${c.text} ${c.border}`}>
              {project.category}
            </span>
            {isSoon ? (
              <span className="text-xs px-2.5 py-1 rounded-full bg-blue-950/40 text-blue-400 border border-blue-800/40">
                Coming Soon
              </span>
            ) : (
              <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-950/40 text-emerald-400 border border-emerald-800/40 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live
              </span>
            )}
            <span className="text-xs px-2.5 py-1 rounded-full border border-white/10 text-white/30">
              {project.role}
            </span>
          </div>

          <h1 className="font-['Syne'] text-3xl md:text-5xl font-bold text-white leading-tight mb-5">
            {project.title}
          </h1>
          <p className="text-white/45 text-base md:text-lg leading-relaxed max-w-2xl mb-8">
            {project.summary}
          </p>

          {/* Stack pills */}
          <div className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span
                key={s}
                className="text-xs px-3 py-1.5 rounded-full border border-white/8 text-white/35 hover:border-[#EF9F27]/40 hover:text-white/60 transition-all"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Metrics ────────────────────────────────────────────────────── */}
      <div className="bg-[#151515] border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6 py-10">
          <div className="grid grid-cols-3 gap-4 divide-x divide-white/5">
            {project.metrics.map((m) => (
              <div key={m.label} className="text-center px-4">
                <p className={`font-['Syne'] text-2xl md:text-3xl font-bold ${c.text} mb-1.5`}>
                  {m.value}
                </p>
                <p className="text-xs text-white/30 uppercase tracking-wider">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Case study: Problem → Approach → Outcome ───────────────────── */}
      <div className="max-w-4xl mx-auto px-6 py-16 space-y-8">

        {/* 01 — Problem */}
        <CaseBlock
          number="01"
          label="Problem"
          ringColor="bg-red-500/10 border-red-500/20"
          numColor="text-red-400"
        >
          <p className="text-white/55 leading-relaxed text-sm md:text-base">
            {project.problem}
          </p>
        </CaseBlock>

        {/* 02 — Approach */}
        <CaseBlock
          number="02"
          label="Approach"
          ringColor="bg-[#EF9F27]/10 border-[#EF9F27]/25"
          numColor="text-[#EF9F27]"
        >
          <p className="text-white/55 leading-relaxed text-sm md:text-base">
            {project.approach}
          </p>
        </CaseBlock>

        {/* 03 — Outcome */}
        <CaseBlock
          number="03"
          label="Outcome"
          ringColor={`${c.bg} ${c.border}`}
          numColor={c.text}
        >
          {isSoon ? (
            <p className="text-white/25 italic text-sm">
              This project is in progress — check back soon for results.
            </p>
          ) : (
            <p className="text-white/55 leading-relaxed text-sm md:text-base">
              {project.outcome}
            </p>
          )}
        </CaseBlock>

      </div>

      {/* ── Pipeline flow ──────────────────────────────────────────────── */}
      <div className="bg-[#151515] border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <p className="text-xs text-white/25 uppercase tracking-widest mb-7">
            Data Pipeline
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {project.pipeline.map((step, i) => (
              <span key={step} className="contents">
                <span
                  className={`px-4 py-2 rounded-lg border text-xs font-medium transition-colors ${
                    i === project.pipeline.length - 1
                      ? `${c.bg} ${c.border} ${c.text}`
                      : "bg-white/[0.03] border-white/8 text-white/40"
                  }`}
                >
                  {step}
                </span>
                {i < project.pipeline.length - 1 && (
                  <ArrowRight size={12} className="text-white/15 flex-shrink-0" />
                )}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Prev / next + CTA ──────────────────────────────────────────── */}
      <div className="max-w-4xl mx-auto px-6 py-12">

        <div className="flex justify-between gap-4 mb-10">
          {prev ? (
            <Link
              href={`/projects/${prev.id}`}
              className="flex items-center gap-2 text-sm text-white/30 hover:text-white transition-colors max-w-[45%]"
            >
              <ArrowLeft size={14} className="flex-shrink-0" />
              <span className="truncate">{prev.title}</span>
            </Link>
          ) : <div />}
          {next ? (
            <Link
              href={`/projects/${next.id}`}
              className="flex items-center gap-2 text-sm text-white/30 hover:text-white transition-colors max-w-[45%] text-right"
            >
              <span className="truncate">{next.title}</span>
              <ArrowRight size={14} className="flex-shrink-0" />
            </Link>
          ) : <div />}
        </div>

        {/* Contact CTA */}
        <div className="p-8 rounded-2xl border border-white/6 bg-white/[0.02] text-center">
          <p className="text-sm text-white/40 mb-5">Interested in this kind of work? Let's talk.</p>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#EF9F27] text-[#111] text-sm font-semibold hover:bg-[#d4891e] transition-colors"
          >
            Get in touch
          </Link>
        </div>
      </div>

    </main>
  );
}

// ─── helper ────────────────────────────────────────────────────────────────
function CaseBlock({
  number,
  label,
  ringColor,
  numColor,
  children,
}: {
  number: string;
  label: string;
  ringColor: string;
  numColor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-5 md:gap-8 items-start">
      {/* Number badge */}
      <div className="flex-shrink-0 pt-0.5">
        <div className={`w-9 h-9 rounded-full border flex items-center justify-center ${ringColor}`}>
          <span className={`text-xs font-['Syne'] font-bold ${numColor}`}>{number}</span>
        </div>
      </div>

      {/* Card */}
      <div className="flex-1 border border-white/8 rounded-2xl p-6 bg-white/[0.02]">
        <h3 className="font-['Syne'] text-base font-semibold text-white mb-3">{label}</h3>
        {children}
      </div>
    </div>
  );
}

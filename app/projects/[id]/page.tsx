import { projects } from "@/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, GitFork, ArrowRight } from "lucide-react";
import type { Metadata } from "next";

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
    description: project.bullets[0],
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
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs px-4 py-1.5 rounded-full border border-white/10 text-white/40 hover:border-white/25 hover:text-white transition-all flex-shrink-0 ml-4"
            >
              <GitFork size={12} />
              GitHub
            </a>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 pt-12 pb-8">
        <p className="text-xs text-[#EF9F27] mb-3">{project.year}</p>
        <h1 className="font-['Syne'] text-3xl md:text-5xl font-bold text-white leading-tight mb-6">
          {project.title}
        </h1>
        <div className="flex flex-wrap gap-2 mb-10">
          {project.stack.map((s) => (
            <span key={s} className="text-xs px-3 py-1.5 rounded-full border border-white/8 text-white/35">{s}</span>
          ))}
        </div>
        <ul className="list-disc pl-5 space-y-4 text-sm md:text-base text-white/55 leading-relaxed">
          {project.bullets.map((b) => <li key={b}>{b}</li>)}
        </ul>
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

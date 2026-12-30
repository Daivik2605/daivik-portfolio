import Link from "next/link";
import { projects } from "@/data";

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-[#111]">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-['Syne'] text-4xl md:text-5xl font-bold text-white mb-12">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project) => (
            <div key={project.id} className="border border-white/10 rounded-2xl p-6 bg-white/[0.03] flex flex-col gap-4">
              <div>
                <p className="text-xs text-[#EF9F27] mb-2">{project.year}</p>
                <h3 className="font-['Syne'] text-lg font-semibold text-white mb-2">{project.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{project.bullets[0]}</p>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-auto">
                {project.stack.map((s) => (
                  <span key={s} className="text-xs px-2.5 py-1 rounded-full border border-white/8 text-white/30">{s}</span>
                ))}
              </div>
              <div className="flex gap-5 text-sm">
                <Link href={`/projects/${project.id}`} className="text-white/60 hover:text-[#EF9F27] transition-colors">
                  Details
                </Link>
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-[#EF9F27] transition-colors">
                    GitHub
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

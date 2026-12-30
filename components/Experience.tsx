import { experience } from "@/data";

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-[#151515]">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-['Syne'] text-4xl md:text-5xl font-bold text-white mb-12">Experience</h2>
        <div className="space-y-4">
          {experience.map((job) => (
            <div key={job.company} className="border border-white/8 rounded-2xl p-6 bg-white/[0.02]">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                <h3 className="font-['Syne'] text-lg font-semibold text-white">{job.role}</h3>
                <span className="text-xs text-[#EF9F27]">{job.period}</span>
              </div>
              <p className="text-sm text-white/40 mb-4">{job.company} · {job.location}</p>
              <ul className="list-disc pl-5 space-y-2 text-sm text-white/55 leading-relaxed">
                {job.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

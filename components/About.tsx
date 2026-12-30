import { skills, languages } from "@/data";

export default function About() {
  return (
    <section id="skills" className="py-24 bg-[#111]">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-['Syne'] text-4xl md:text-5xl font-bold text-white mb-12">Skills</h2>
        <dl className="space-y-4">
          {skills.map((s) => (
            <div key={s.group} className="grid md:grid-cols-[220px_1fr] gap-1 md:gap-6 border-b border-white/6 pb-4">
              <dt className="text-sm font-semibold text-white">{s.group}</dt>
              <dd className="text-sm text-white/50 leading-relaxed">{s.items}</dd>
            </div>
          ))}
        </dl>
        <p className="text-sm text-white/30 mt-8">{languages}</p>
      </div>
    </section>
  );
}

import { education } from "@/data";

const colorMap: Record<string, { accent: string; bg: string }> = {
  amber: { accent: "text-[#EF9F27]", bg: "bg-[#EF9F27]/10 border-[#EF9F27]/20" },
  blue: { accent: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
};

export default function Education() {
  return (
    <section id="education" className="py-24 bg-[#111]">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-xs text-white/30 uppercase tracking-widest mb-3">Background</p>
        <h2 className="font-['Syne'] text-4xl md:text-5xl font-bold text-white mb-12">Education</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {education.map((edu) => {
            const c = colorMap[edu.color] || colorMap.amber;
            return (
              <div
                key={edu.degree}
                className="border border-white/8 rounded-2xl p-6 bg-white/[0.02] hover:border-white/15 transition-all"
              >
                <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs mb-5 ${c.bg} ${c.accent}`}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
                  </svg>
                  {edu.period}
                </div>
                <h3 className="font-['Syne'] text-lg font-semibold text-white mb-1">{edu.degree}</h3>
                <p className="text-sm text-white/40 mb-1">{edu.school}</p>
                <p className="text-sm text-white/25">{edu.location}</p>
                <div className="mt-4 pt-4 border-t border-white/6 flex items-center justify-between">
                  <span className="text-xs text-white/30">GPA</span>
                  <span className={`text-sm font-semibold font-['Syne'] ${c.accent}`}>{edu.gpa}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { personal, skills } from "@/data";

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#151515]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

          {/* Left */}
          <div>
            <p className="text-xs text-white/30 uppercase tracking-widest mb-3">About</p>
            <h2 className="font-['Syne'] text-4xl md:text-5xl font-bold text-white mb-8">
              Who I am
            </h2>
            <p className="text-white/50 text-base leading-relaxed mb-6">
              {personal.bio}
            </p>
            <div className="flex items-center gap-2 text-sm text-white/30">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Currently open to Data Engineering and Data Analyst roles in Toronto or remote.
            </div>
          </div>

          {/* Right — skills grid */}
          <div>
            <p className="text-xs text-white/30 uppercase tracking-widest mb-6">Tech stack</p>
            <div className="grid grid-cols-2 gap-2">
              {skills.map((s) => (
                <div
                  key={s}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl border border-white/6 bg-white/[0.02] hover:border-[#EF9F27]/30 hover:bg-[#EF9F27]/5 transition-all group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EF9F27]/40 group-hover:bg-[#EF9F27] transition-colors flex-shrink-0" />
                  <span className="text-sm text-white/50 group-hover:text-white/80 transition-colors">{s}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

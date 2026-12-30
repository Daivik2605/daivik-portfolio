import { certifications } from "@/data";

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 bg-[#151515]">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-['Syne'] text-4xl md:text-5xl font-bold text-white mb-12">Certifications</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certifications.map((c) => (
            <div key={c.name} className="border border-white/8 rounded-2xl p-6 bg-white/[0.02]">
              <p className="text-xs text-[#EF9F27] mb-3">{c.date}</p>
              <h3 className="font-['Syne'] text-lg font-semibold text-white mb-1">{c.name}</h3>
              <p className="text-sm text-white/40">{c.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

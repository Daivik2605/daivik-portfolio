import { personal } from "@/data";
import { Mail, ExternalLink, GitFork, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#151515] border-t-2 border-[#EF9F27]">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-xs text-white/30 uppercase tracking-widest mb-4">Let's work together</p>
        <h2 className="font-['Syne'] text-4xl md:text-6xl font-bold text-white mb-6">
          Got a problem<br />
          <span className="text-[#EF9F27]">worth solving?</span>
        </h2>
        <p className="text-white/35 text-base max-w-md mx-auto mb-10">
          Open to Data Engineering and Data Analyst roles in Toronto or remote. I respond within 24 hours.
        </p>

        {/* Primary CTA */}
        <a
          href={`mailto:${personal.email}`}
          className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#EF9F27] text-[#111] text-sm font-semibold hover:bg-[#d4891e] transition-colors mb-10"
        >
          <Mail size={16} />
          {personal.email}
        </a>

        {/* Social links */}
        <div className="flex justify-center gap-4 mt-2">
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 text-white/40 text-sm hover:border-white/25 hover:text-white transition-all"
          >
            <ExternalLink size={14} />
            LinkedIn
          </a>
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 text-white/40 text-sm hover:border-white/25 hover:text-white transition-all"
          >
            <GitFork size={14} />
            GitHub
          </a>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/20">© 2026 Daivik Pelathur</p>
          <div className="flex items-center gap-1 text-xs text-white/20">
            <MapPin size={10} />
            Toronto, Ontario, Canada
          </div>
        </div>
      </div>
    </section>
  );
}

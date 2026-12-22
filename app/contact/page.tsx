import { Suspense } from "react";
import ProjectBriefForm from "@/components/ProjectBriefForm";
import { Mail, Phone, MessageCircle } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24 px-5 sm:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEDBBF] border border-[#B88E44]/30 text-[#8C6319] font-mono text-xs uppercase tracking-[0.25em] mb-4">
          ✦ Start a Project
        </span>
        <h1 className="font-display text-5xl sm:text-7xl text-[#110E0B] font-normal leading-[1.1] mb-6">
          Let’s Build Stories <span className="rose-gradient-text italic">That Travel.</span>
        </h1>
        <p className="text-[#3C3024] text-base sm:text-lg leading-relaxed font-sans font-light">
          Whether you need a multi-language OTT dubbing season, a high-impact vertical micro-drama, or ongoing YouTube creator localization, complete the brief below for a detailed proposal within 24 hours.
        </p>
      </div>

      {/* Direct Contact Fast-Track Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
        <a
          href="tel:+918377086807"
          className="glass-card card-interactive p-6 rounded-2xl border border-[#B88E44]/25 hover:border-[#E5927F] bg-[#FFFDF9]/85 flex items-center gap-4 group"
        >
          <div className="w-12 h-12 rounded-xl bg-[#0C0A08] border border-[#B88E44]/40 flex items-center justify-center text-[#E5927F] group-hover:scale-110 transition-transform duration-300 shrink-0 shadow-md">
            <Phone className="w-5 h-5" />
          </div>
          <div>
            <span className="font-mono text-[10px] uppercase text-[#73604E] tracking-wider block">
              Call Direct
            </span>
            <span className="font-display text-lg text-[#110E0B] font-semibold block group-hover:text-[#8C6319] transition-colors">
              +91 8377086807
            </span>
          </div>
        </a>

        <div className="glass-card card-interactive p-6 rounded-2xl border border-[#B88E44]/25 hover:border-[#E5927F] bg-[#FFFDF9]/85 flex items-center gap-4 group">
          <div className="w-12 h-12 rounded-xl bg-[#0C0A08] border border-[#B88E44]/40 flex items-center justify-center text-[#E5927F] group-hover:scale-110 transition-transform duration-300 shrink-0 shadow-md">
            <Mail className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <span className="font-mono text-[10px] uppercase text-[#73604E] tracking-wider block mb-0.5">
              Email Queries
            </span>
            <a
              href="mailto:partner@echobridgestudio.in"
              className="font-display text-sm sm:text-base text-[#110E0B] font-semibold block truncate hover:text-[#8C6319] transition-colors"
            >
              partner@echobridgestudio.in
            </a>
            <a
              href="mailto:echobridgestudio6@gmail.com"
              className="font-display text-sm text-[#3C3024] font-medium block truncate hover:text-[#8C6319] transition-colors"
            >
              echobridgestudio6@gmail.com
            </a>
          </div>
        </div>

        <a
          href="https://wa.me/918377086807"
          target="_blank"
          rel="noopener noreferrer"
          className="glass-card card-interactive p-6 rounded-2xl border border-[#B88E44]/25 hover:border-[#25D366] bg-[#FFFDF9]/85 flex items-center gap-4 group"
        >
          <div className="w-12 h-12 rounded-xl bg-[#0C0A08] border border-[#B88E44]/40 flex items-center justify-center text-[#25D366] group-hover:scale-110 transition-transform duration-300 shrink-0 shadow-md">
            <MessageCircle className="w-5 h-5" />
          </div>
          <div>
            <span className="font-mono text-[10px] uppercase text-[#73604E] tracking-wider block">
              WhatsApp Chat
            </span>
            <span className="font-display text-lg text-[#110E0B] font-semibold block group-hover:text-[#1e8a44] transition-colors">
              Immediate Response
            </span>
          </div>
        </a>
      </div>

      {/* Main Interactive Brief Form */}
      <Suspense fallback={<div className="text-center py-20 font-mono text-xs text-[#73604E]">Loading Project Brief...</div>}>
        <ProjectBriefForm />
      </Suspense>
    </div>
  );
}

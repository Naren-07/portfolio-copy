import RosterForm from "@/components/RosterForm";
import { Mic, ShieldCheck, Sparkles, Award } from "lucide-react";

export default function JoinRosterPage() {
  return (
    <div className="pt-32 pb-24 px-5 sm:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEDBBF] border border-[#B88E44]/30 text-[#8C6319] font-mono text-xs uppercase tracking-[0.25em] mb-4">
          ✦ Voice Artists & Sound Engineers
        </span>
        <h1 className="font-display text-5xl sm:text-7xl text-[#110E0B] font-normal leading-[1.1] mb-6">
          Join the 100+ <span className="rose-gradient-text italic font-serif">Talent Roster</span>
        </h1>
        <p className="text-[#3C3024] text-base sm:text-lg leading-relaxed font-sans font-light">
          Are you a professional voice actor, dubbing artist, or sound designer? We are continuously casting across 20+ Indian and international languages for upcoming streaming series and commercial productions.
        </p>
      </div>

      {/* Network Benefits */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
        <div className="glass-card p-6 rounded-2xl border border-[#B88E44]/25 bg-[#FFFDF9]/85 shadow-sm hover:border-[#E5927F] hover:shadow-[0_16px_36px_rgba(229,146,127,0.16)] transition-all">
          <div className="w-10 h-10 rounded-xl bg-[#0C0A08] border border-[#B88E44]/40 flex items-center justify-center text-[#E5927F] mb-4 shadow-md">
            <Mic className="w-5 h-5" />
          </div>
          <h3 className="font-display text-xl text-[#110E0B] font-medium mb-1">
            Top Streaming Shows
          </h3>
          <p className="text-xs text-[#3C3024] leading-relaxed">
            Direct casting for OTT platforms including Story TV, Kuku TV, ShareChat, and international distribution partners.
          </p>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-[#B88E44]/25 bg-[#FFFDF9]/85 shadow-sm hover:border-[#E5927F] hover:shadow-[0_16px_36px_rgba(229,146,127,0.16)] transition-all">
          <div className="w-10 h-10 rounded-xl bg-[#0C0A08] border border-[#B88E44]/40 flex items-center justify-center text-[#E5927F] mb-4 shadow-md">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-display text-xl text-[#110E0B] font-medium mb-1">
            Fair & Prompt Pay
          </h3>
          <p className="text-xs text-[#3C3024] leading-relaxed">
            Transparent industry-standard contracts, timely disbursements, and consistent ongoing season bookings.
          </p>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-[#B88E44]/25 bg-[#FFFDF9]/85 shadow-sm hover:border-[#E5927F] hover:shadow-[0_16px_36px_rgba(229,146,127,0.16)] transition-all">
          <div className="w-10 h-10 rounded-xl bg-[#0C0A08] border border-[#B88E44]/40 flex items-center justify-center text-[#E5927F] mb-4 shadow-md">
            <Award className="w-5 h-5" />
          </div>
          <h3 className="font-display text-xl text-[#110E0B] font-medium mb-1">
            Creative Direction
          </h3>
          <p className="text-xs text-[#3C3024] leading-relaxed">
            Collaborate directly with senior voice directors and sound supervisors who elevate your performance.
          </p>
        </div>
      </div>

      {/* Roster Application Form */}
      <RosterForm />
    </div>
  );
}

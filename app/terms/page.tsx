export default function TermsPage() {
  return (
    <div className="pt-32 pb-24 px-5 sm:px-8 max-w-4xl mx-auto">
      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEDBBF] border border-[#B88E44]/30 text-[#8C6319] font-mono text-xs uppercase tracking-[0.25em] mb-4">
        ✦ Studio Operations
      </span>
      <h1 className="font-display text-4xl sm:text-6xl text-[#110E0B] font-normal mb-8">
        Terms of Engagement & <span className="rose-gradient-text italic font-serif">Production Standards</span>
      </h1>
      <div className="space-y-6 text-sm text-[#3C3024] leading-relaxed font-sans glass-card p-8 sm:p-12 rounded-3xl border border-[#B88E44]/25 bg-[#FFFDF9]/85 shadow-sm">
        <p>
          These Terms govern production engagements, localization deliverables, and voice-over commissions executed by <strong className="text-[#110E0B]">EchoBridge Studio</strong>.
        </p>
        <h2 className="font-display text-2xl text-[#110E0B] font-medium pt-4">
          1. Deliverable Formats & Quality Assurance
        </h2>
        <p>
          All audio deliverables are mastered to broadcast standards (typically 24-bit / 48kHz WAV multi-track stems, stereo deliverables, and 5.1 / binaural configurations where specified in the project scope). All dialogue is reviewed by native language supervisors prior to client delivery.
        </p>
        <h2 className="font-display text-2xl text-[#110E0B] font-medium pt-4">
          2. Revisions & Pickup Sessions
        </h2>
        <p>
          Every standard engagement includes pickup recording sessions to correct mispronunciations or technical discrepancies against approved scripts. Creative script alterations post-recording are accommodated at standard hourly studio rates.
        </p>
        <h2 className="font-display text-2xl text-[#110E0B] font-medium pt-4">
          3. Intellectual Property & Commercial Buyouts
        </h2>
        <p>
          Upon receipt of full contractual settlement, all agreed broadcast, streaming, and synchronization rights for the commissioned localization deliverables transfer to the client according to the project agreement.
        </p>
      </div>
    </div>
  );
}

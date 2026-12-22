export default function PrivacyPage() {
  return (
    <div className="pt-32 pb-24 px-5 sm:px-8 max-w-4xl mx-auto">
      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEDBBF] border border-[#B88E44]/30 text-[#8C6319] font-mono text-xs uppercase tracking-[0.25em] mb-4">
        ✦ Legal & Compliance
      </span>
      <h1 className="font-display text-4xl sm:text-6xl text-[#110E0B] font-normal mb-8">
        Privacy & <span className="rose-gradient-text italic font-serif">Data Protection Policy</span>
      </h1>
      <div className="space-y-6 text-sm text-[#3C3024] leading-relaxed font-sans glass-card p-8 sm:p-12 rounded-3xl border border-[#B88E44]/25 bg-[#FFFDF9]/85 shadow-sm">
        <p>
          At <strong className="text-[#110E0B]">EchoBridge Studio</strong> (operated by Founder Sarika Sharma), we prioritize the strict confidentiality and privacy of our clients, streaming platform partners, voice talent, and website visitors in accordance with applicable global data privacy regulations and India&apos;s Digital Personal Data Protection (DPDP) Act.
        </p>
        <h2 className="font-display text-2xl text-[#110E0B] font-medium pt-4">
          1. Information We Collect
        </h2>
        <p>
          When you submit an interactive project brief, contact form, or voice talent application, we collect your name, business email, contact number, company name, dialect preferences, project parameters, and audition links. We do not sell or rent this data to third parties.
        </p>
        <h2 className="font-display text-2xl text-[#110E0B] font-medium pt-4">
          2. Content Security & NDAs
        </h2>
        <p>
          Scripts, video cuts, dialogue bibles, and audio stems shared with EchoBridge Studio are treated as confidential intellectual property under strict non-disclosure obligations. Partner recording sessions adhere to TPN (Trusted Partner Network) security standards.
        </p>
        <h2 className="font-display text-2xl text-[#110E0B] font-medium pt-4">
          3. Contact for Privacy Inquiries
        </h2>
        <p>
          For any questions regarding your data, or to request deletion of your information from our talent registry, contact our Data Protection Officer at:
          <br />
          <strong className="text-[#110E0B] font-semibold">partner@echobridgestudio.in · echobridgestudio6@gmail.com · +91 8377086807</strong>
        </p>
      </div>
    </div>
  );
}

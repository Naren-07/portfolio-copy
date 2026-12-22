import { getLanguages } from "@/lib/data";
import LanguageMap from "@/components/LanguageMap";
import GoldenIndiaMap from "@/components/GoldenIndiaMap";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";

export default function LanguagesPage() {
  const languages = getLanguages();

  return (
    <div className="pt-32 pb-24 px-5 sm:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="max-w-3xl mb-16">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEDBBF] border border-[#B88E44]/30 text-[#8C6319] font-mono text-xs uppercase tracking-[0.25em] mb-4">
          <Sparkles className="w-3.5 h-3.5 text-[#8C6319]" />
          <span>Pan-India & Global Acoustic Coverage</span>
        </span>
        <h1 className="font-display text-5xl sm:text-7xl text-[#110E0B] font-normal leading-[1.1] mb-6">
          20+ Languages. <br />
          <span className="rose-gradient-text italic font-serif">Infinite Cultural Resonance.</span>
        </h1>
        <p className="text-[#3C3024] text-base sm:text-lg leading-relaxed font-sans font-light">
          A great story deserves to be understood everywhere. From the heart of India&apos;s linguistic tapestry to Europe, the Americas, and Southeast Asia, we ensure your characters sound authentic in every market.
        </p>
      </div>

      {/* Featured: Golden World Map Highlighting India HQ */}
      <div className="mb-24">
        <div className="mb-6">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#8C6319] block mb-1">
            ✦ Global Acoustic Coverage · India HQ
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-[#110E0B] font-medium">
            World Voice Network & India Production Hub
          </h2>
        </div>
        <GoldenIndiaMap />
      </div>

      {/* Interactive Language Casting Grid */}
      <div className="mb-20">
        <div className="mb-6">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#8C6319] block mb-1">
            ✦ Global Dialect Matrix
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-[#110E0B] font-medium">
            International Language Casting & Script Transcreation
          </h2>
        </div>
        <LanguageMap languages={languages} />
      </div>

      {/* Cultural Nuance Quality Standards (20% Obsidian Luxury Contrast Anchor) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-10 rounded-3xl bg-gradient-to-b from-[#140F0B] via-[#1A130C] to-[#0E0B08] border border-[#B88E44]/40 shadow-2xl mb-20">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#E5927F] block mb-2 font-medium">
            01 · Colloquial Transcreation
          </span>
          <p className="text-xs text-[#D9CBBF] leading-relaxed">
            We adapt idiomatic expressions, humor, and cultural references so dialogues sound natural, not machine-translated.
          </p>
        </div>
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#E5927F] block mb-2 font-medium">
            02 · Precision Lip-Sync Matching
          </span>
          <p className="text-xs text-[#D9CBBF] leading-relaxed">
            Our dialogue adapters match mouth movements, labial consonants, and phrase duration with frame-perfect precision.
          </p>
        </div>
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#E5927F] block mb-2 font-medium">
            03 · 100+ Native Voice Artists
          </span>
          <p className="text-xs text-[#D9CBBF] leading-relaxed">
            Every dialect is performed by vetted native voice talent directed by experienced regional language supervisors.
          </p>
        </div>
      </div>

      {/* CTA Band */}
      <div className="glass-card card-interactive rounded-3xl p-8 sm:p-12 text-center border border-[#B88E44]/30 bg-[#FFFDF9]/85 shadow-[0_16px_36px_rgba(184,142,68,0.12)] max-w-3xl mx-auto">
        <h3 className="font-display text-3xl sm:text-4xl text-[#110E0B] font-medium mb-3">
          Need a dialect not listed here?
        </h3>
        <p className="text-sm text-[#3C3024] mb-6 font-sans">
          Our international casting network auditions and sources bespoke native talent within 48 to 72 hours.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs font-semibold tracking-wider text-[#0C0A08] bg-gradient-to-r from-[#F5C7B8] via-[#E5927F] to-[#C97360] shadow-[0_10px_25px_rgba(229,146,127,0.35)] hover:shadow-[0_14px_32px_rgba(229,146,127,0.5)] hover:scale-105 transition-all"
        >
          <span>Request Custom Language Cast</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

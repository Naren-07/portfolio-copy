import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Award, Compass, Heart, Sparkles, Tv, Radio, Clapperboard } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="pt-28 pb-24">
      {/* 1. Dark Cinematic Hero Header */}
      <section className="px-5 sm:px-8 max-w-7xl mx-auto mb-20">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEDBBF] border border-[#B88E44]/30 text-[#8C6319] font-mono text-xs uppercase tracking-[0.25em] mb-4">
            ✦ Studio Origins & Leadership
          </span>
          <h1 className="font-display text-5xl sm:text-7xl text-[#110E0B] font-normal leading-[1.1] mb-6">
            Meet the Founder: <br />
            <span className="rose-gradient-text italic font-serif">Sarika Sharma</span>
          </h1>
          <p className="text-[#3C3024] text-base sm:text-lg leading-relaxed font-sans font-light">
            With decades of hands-on leadership at India&apos;s foremost media broadcast networks, Sarika Sharma founded EchoBridge Studio with a singular focus: transforming regional voices into global emotional powerhouses.
          </p>
        </div>
      </section>

      {/* 2. Founder Story Card (Rich Golden Obsidian Theme - 20% Anchor) */}
      <section className="px-5 sm:px-8 py-20 mb-24 bg-gradient-to-b from-[#140F0B] via-[#1A130C] to-[#0E0B08] border-y border-[#B88E44]/40 rounded-3xl relative overflow-hidden shadow-2xl">
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[450px] h-[450px] bg-[radial-gradient(circle,rgba(212,175,106,0.12)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border-2 border-[#D4AF6A]/50 shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
              <Image
                src="/assets/founder.jpg"
                alt="Sarika Sharma, Founder & Creative Director"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C0A07]/80 via-transparent to-transparent" />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#D4AF6A] flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF6A]" />
              <span>Founder&apos;s Note & Mission</span>
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-[#FBF6EE] font-medium leading-tight">
              &ldquo;Stories were never meant to stay in one language.&rdquo;
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-[#D9CBBF] leading-relaxed font-sans font-light">
              <p>
                Throughout my broadcast career managing high-stakes media operations across <strong className="text-[#FBF6EE] font-medium">Zee Entertainment Enterprises Ltd.</strong>, <strong className="text-[#FBF6EE] font-medium">Star Network (Star India Pvt. Ltd.)</strong>, and <strong className="text-[#FBF6EE] font-medium">PlanetCast</strong>, one truth stood out: great storytelling knows no geographic boundaries, but poor localization kills cultural connection.
              </p>
              <p>
                EchoBridge Studio was built as a creative bridge — uniting veteran voice artists, linguistic transcreators, and next-generation AI workflows so that creators and streamers can deliver broadcast-grade content that feels authentically local everywhere.
              </p>
            </div>
            <div className="pt-4 border-t border-[rgba(212,175,106,0.2)] flex items-center justify-between">
              <div>
                <span className="font-display text-2xl text-[#FBF6EE] block font-semibold">
                  Sarika Sharma
                </span>
                <span className="font-mono text-xs uppercase tracking-wider text-[#D4AF6A]">
                  Founder & Creative Director
                </span>
              </div>
              <a
                href="https://linkedin.com/in/sarikasharma06"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#D4AF6A] hover:text-[#F8E3B6] border-b border-[#D4AF6A]/40 pb-0.5 transition-colors"
              >
                <span>LinkedIn Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Broadcast Leadership Timeline */}
      <section className="px-5 sm:px-8 max-w-5xl mx-auto mb-24">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEDBBF] border border-[#B88E44]/30 text-[#8C6319] font-mono text-xs uppercase tracking-[0.25em] mb-4">
            ✦ Executive Media Background
          </span>
          <h2 className="font-display text-4xl sm:text-5xl text-[#110E0B] font-normal">
            The Journey to <span className="rose-gradient-text italic font-serif">EchoBridge</span>
          </h2>
        </div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:left-1/2 before:-translate-x-1/2 before:w-px before:bg-[#B88E44]/30 hidden md:block">
          {/* Timeline Item 1 */}
          <div className="relative flex items-center justify-between">
            <div className="w-[45%] text-right pr-8">
              <span className="font-mono text-xs text-[#8C6319] uppercase tracking-wider block mb-1">
                Broadcasting Operations
              </span>
              <h3 className="font-display text-2xl text-[#110E0B] font-medium mb-1">
                Zee Entertainment Enterprises Ltd.
              </h3>
              <p className="text-xs text-[#3C3024] leading-relaxed">
                Supervising national channel operations, content transmission workflows, and multilingual broadcast delivery.
              </p>
            </div>
            <div className="w-8 h-8 rounded-full bg-[#0C0A08] border border-[#B88E44]/40 text-[#E5927F] flex items-center justify-center shrink-0 z-10 shadow-md">
              <Tv className="w-4 h-4" />
            </div>
            <div className="w-[45%] pl-8" />
          </div>

          {/* Timeline Item 2 */}
          <div className="relative flex items-center justify-between">
            <div className="w-[45%] pr-8" />
            <div className="w-8 h-8 rounded-full bg-[#0C0A08] border border-[#B88E44]/40 text-[#D4AF6A] flex items-center justify-center shrink-0 z-10 shadow-md">
              <Radio className="w-4 h-4" />
            </div>
            <div className="w-[45%] text-left pl-8">
              <span className="font-mono text-xs text-[#8C6319] uppercase tracking-wider block mb-1">
                Network Leadership
              </span>
              <h3 className="font-display text-2xl text-[#110E0B] font-medium mb-1">
                Star Network (Star India Pvt. Ltd.)
              </h3>
              <p className="text-xs text-[#3C3024] leading-relaxed">
                Driving media operations across regional entertainment bouquets with strict broadcast quality control.
              </p>
            </div>
          </div>

          {/* Timeline Item 3 */}
          <div className="relative flex items-center justify-between">
            <div className="w-[45%] text-right pr-8">
              <span className="font-mono text-xs text-[#8C6319] uppercase tracking-wider block mb-1">
                Digital Distribution
              </span>
              <h3 className="font-display text-2xl text-[#110E0B] font-medium mb-1">
                PlanetCast Media Services
              </h3>
              <p className="text-xs text-[#3C3024] leading-relaxed">
                Spearheading high-volume cloud media ingest, playout pipelines, and multi-format distribution infrastructure.
              </p>
            </div>
            <div className="w-8 h-8 rounded-full bg-[#0C0A08] border border-[#B88E44]/40 text-[#E5927F] flex items-center justify-center shrink-0 z-10 shadow-md">
              <Clapperboard className="w-4 h-4" />
            </div>
            <div className="w-[45%] pl-8" />
          </div>

          {/* Timeline Item 4 */}
          <div className="relative flex items-center justify-between">
            <div className="w-[45%] pr-8" />
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#F5C7B8] to-[#E5927F] text-[#0C0A08] flex items-center justify-center shrink-0 z-10 shadow-[0_4px_16px_rgba(229,146,127,0.4)]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="w-[45%] text-left pl-8">
              <span className="font-mono text-xs text-[#8C6319] uppercase tracking-wider block mb-1">
                Present · Studio Founding
              </span>
              <h3 className="font-display text-2xl text-[#110E0B] font-medium mb-1">
                EchoBridge Studio
              </h3>
              <p className="text-xs text-[#3C3024] leading-relaxed">
                Building a multi-format creative powerhouse serving OTT platforms, creators, and brands globally.
              </p>
            </div>
          </div>
        </div>

        {/* Mobile Timeline View */}
        <div className="space-y-6 md:hidden">
          {[
            {
              role: "Broadcasting Operations",
              company: "Zee Entertainment Enterprises Ltd.",
              desc: "Channel broadcast operations and multilingual network delivery.",
            },
            {
              role: "Network Operations",
              company: "Star Network (Star India Pvt. Ltd.)",
              desc: "Regional entertainment bouquets and broadcast quality assurance.",
            },
            {
              role: "Digital Distribution",
              company: "PlanetCast Media Services",
              desc: "Cloud media ingest, playout pipelines, and multi-format infrastructure.",
            },
            {
              role: "Present · Studio Leadership",
              company: "EchoBridge Studio",
              desc: "End-to-end voice, localization, and AI content production.",
            },
          ].map((item, i) => (
            <div key={i} className="glass-card p-6 rounded-2xl border border-[#B88E44]/25 bg-[#FFFDF9]/85 shadow-sm">
              <span className="font-mono text-[10px] uppercase text-[#8C6319] tracking-widest block mb-1">
                {item.role}
              </span>
              <h3 className="font-display text-xl text-[#110E0B] font-medium mb-2">
                {item.company}
              </h3>
              <p className="text-xs text-[#3C3024] leading-relaxed font-sans">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Values Strip */}
      <section className="px-5 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-card p-8 rounded-2xl border border-[#B88E44]/25 bg-[#FFFDF9]/85 hover:border-[#E5927F] hover:shadow-[0_16px_36px_rgba(229,146,127,0.16)] transition-all">
            <div className="w-12 h-12 rounded-xl bg-[#0C0A08] border border-[#B88E44]/40 flex items-center justify-center mb-6 text-[#E5927F] shadow-md">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-display text-2xl text-[#110E0B] font-medium mb-3">
              Creativity
            </h3>
            <p className="text-xs text-[#3C3024] leading-relaxed font-sans">
              Storytelling always comes first. Technology and AI exist to amplify human emotion, not replace it.
            </p>
          </div>

          <div className="glass-card p-8 rounded-2xl border border-[#B88E44]/25 bg-[#FFFDF9]/85 hover:border-[#E5927F] hover:shadow-[0_16px_36px_rgba(229,146,127,0.16)] transition-all">
            <div className="w-12 h-12 rounded-xl bg-[#0C0A08] border border-[#B88E44]/40 flex items-center justify-center mb-6 text-[#E5927F] shadow-md">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="font-display text-2xl text-[#110E0B] font-medium mb-3">
              Cultural Insight
            </h3>
            <p className="text-xs text-[#3C3024] leading-relaxed font-sans">
              True localization requires deep respect for local dialects, regional humor, and colloquial rhythms.
            </p>
          </div>

          <div className="glass-card p-8 rounded-2xl border border-[#B88E44]/25 bg-[#FFFDF9]/85 hover:border-[#E5927F] hover:shadow-[0_16px_36px_rgba(229,146,127,0.16)] transition-all">
            <div className="w-12 h-12 rounded-xl bg-[#0C0A08] border border-[#B88E44]/40 flex items-center justify-center mb-6 text-[#E5927F] shadow-md">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-display text-2xl text-[#110E0B] font-medium mb-3">
              Voice Excellence
            </h3>
            <p className="text-xs text-[#3C3024] leading-relaxed font-sans">
              Uncompromising acoustic isolation, Neumann microphone lineups, and pristine 5.1 surround mastering.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Play, Sparkles, Globe, Mic, ShieldCheck, CheckCircle2, MessageCircle } from "lucide-react";
import { getFeaturedProjects, getServices, getStudioData, getPartners, getFaqs, getLanguages } from "@/lib/data";
import FaqAccordion from "@/components/FaqAccordion";
import GoldenIndiaMap from "@/components/GoldenIndiaMap";
import PartnersSection from "@/components/PartnersSection";

import { getOrganizationJsonLd, getFaqJsonLd } from "@/lib/seo";

export default function HomePage() {
  const featuredWork = getFeaturedProjects();
  const services = getServices();
  const studio = getStudioData();
  const partners = getPartners();
  const faqs = getFaqs();
  const languages = getLanguages();

  const orgJsonLd = getOrganizationJsonLd();
  const faqJsonLd = getFaqJsonLd(faqs);

  return (
    <div className="flex flex-col gap-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-20 px-5 sm:px-8 overflow-hidden">
        {/* Ambient background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-b from-[#E5927F]/20 via-[#D4AF6A]/25 to-transparent blur-[120px] pointer-events-none" />

        <div className="max-w-6xl mx-auto text-center relative z-10 flex flex-col items-center">
          {/* Top mono indicator (20% Black & Rose Gold Anchor) */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0C0A08] border border-[#E5927F]/40 mb-8 shadow-glow">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#F5C7B8]">
              REC · GLOBAL VOICE & AI PRODUCTION
            </span>
          </div>

          {/* Main H1 Headline */}
          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl text-[#110E0B] font-normal leading-[1.05] tracking-tight max-w-5xl mb-6">
            Bridging Stories <br className="hidden sm:inline" />
            <span className="rose-gradient-text italic font-serif">Across Worlds.</span>
          </h1>

          {/* Subheading */}
          <p className="font-sans text-base sm:text-xl text-[#3C3024] max-w-2xl mx-auto leading-relaxed mb-10 font-normal">
            AI-powered content, localization, and broadcast-certified voice production — so your story resonates with native impact everywhere.
          </p>

          {/* Dual Primary CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-16">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-sm font-semibold tracking-wider text-[#0C0A08] bg-gradient-to-r from-[#F5C7B8] via-[#E5927F] to-[#C97360] shadow-glow hover:scale-105 transition-all duration-300"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/work"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-sm font-medium tracking-wider text-[#110E0B] border border-[#B88E44]/50 hover:border-[#110E0B] hover:bg-[#EEDBBF] transition-all duration-300"
            >
              <Play className="w-4 h-4 text-[#8C6319] fill-current" />
              <span>Explore Selected Work</span>
            </Link>
          </div>

          {/* Key Metric Snapshot */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-12 pt-10 border-t border-[#B88E44]/25 w-full max-w-4xl">
            {studio.stats.map((s, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <span className="font-display text-3xl sm:text-4xl font-semibold gold-gradient-text">
                  {s.value}
                </span>
                <span className="font-mono text-xs uppercase tracking-wider text-[#73604E] mt-1 text-center font-medium">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. GENRE MARQUEE SECTION */}
      <section className="py-12 bg-gradient-to-r from-[#EEDBBF] via-[#F7EEDF] to-[#EEDBBF] border-y border-[#B88E44]/30 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 mb-6 text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#73604E] font-semibold">
            GENRES · STORYTELLING · AUDIO & VISUAL ADAPTATION
          </span>
        </div>
        <div className="relative w-full overflow-hidden">
          <div className="animate-marquee flex items-center gap-6">
            {[
              "ROMANCE & DRAMA",
              "THRILLER & CRIME",
              "MYTHOLOGY & FANTASY",
              "VOICE DUBBING",
              "AI MICRO-DRAMAS",
              "CULTURAL LOCALIZATION",
              "YOUTUBE SERIALS",
              "SPATIAL AUDIO",
              "ROMANCE & DRAMA",
              "THRILLER & CRIME",
              "MYTHOLOGY & FANTASY",
              "VOICE DUBBING",
              "AI MICRO-DRAMAS",
              "CULTURAL LOCALIZATION",
            ].map((genre, i) => (
              <div
                key={i}
                className="px-6 py-3 rounded-full bg-[#0C0A08] border border-[#E5927F]/30 whitespace-nowrap text-xs font-mono tracking-widest text-[#FDF2EE] flex items-center gap-3 shrink-0 shadow-md"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#E5927F]" />
                <span>{genre}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FOUNDER & STUDIO PHILOSOPHY (RICH GOLDEN OBSIDIAN & ROSE GOLD) */}
      <section className="py-24 px-5 sm:px-8 bg-gradient-to-b from-[#F2E1C6] via-[#EAD4B4] to-[#F2E1C6] border-y border-[#B88E44]/35 relative overflow-hidden">
        {/* Subtle ambient gold radial backdrop */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[550px] h-[550px] bg-[radial-gradient(circle,rgba(212,175,106,0.18)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#8C6319] flex items-center gap-2 font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-[#8C6319]" />
                <span>Founder & Executive Leadership</span>
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#110E0B] font-normal leading-tight">
                One Vision. <br />
                <span className="gold-gradient-text italic font-serif">Infinite Stories.</span>
              </h2>
              <blockquote className="text-xl sm:text-2xl text-[#1A140E] font-display italic leading-relaxed border-l-4 border-[#8C6319] pl-6 my-2 bg-gradient-to-r from-[#B88E44]/20 to-transparent py-3 rounded-r-xl">
                &ldquo;We don’t just translate words — we translate emotions, timing, and cultural soul so every narrative feels born in that tongue.&rdquo;
              </blockquote>
              <p className="text-sm sm:text-base text-[#3C3024] leading-relaxed font-sans font-normal">
                EchoBridge Studio was founded by media broadcast veteran <strong className="text-[#110E0B] font-semibold">Sarika Sharma</strong> to bridge the gap between world-class content creators and regional audiences worldwide. Backed by high-stakes operational leadership across India’s premier broadcast networks, we combine TPN-grade acoustic mastering with next-generation AI workflows for unmatched cultural fidelity.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#8C6319] hover:text-[#110E0B] border-b border-[#8C6319]/50 pb-1 hover:border-[#110E0B] transition-all font-semibold"
                >
                  <span>Meet Founder Sarika Sharma & Full Journey</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border-2 border-[#B88E44]/50 shadow-[0_20px_50px_rgba(140,99,25,0.25)]">
                <Image
                  src="/assets/founder.jpg"
                  alt="Founder Sarika Sharma"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-[#0C0A08]/95 backdrop-blur-md p-5 rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.4)] border border-[#E5927F]/40 max-w-xs">
                <span className="font-mono text-[10px] text-[#F5C7B8] uppercase tracking-widest block mb-1">
                  Founder & Creative Director
                </span>
                <span className="font-display text-xl text-white font-semibold block">
                  Sarika Sharma
                </span>
                <span className="text-xs text-[#FAF0D8] font-sans font-medium mt-0.5 block">
                  <span className="text-[#D4AF6A] font-semibold">Zee</span> · <span className="text-[#D4AF6A] font-semibold">Star Network</span> · <span className="text-[#D4AF6A] font-semibold">PlanetCast</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* 4. SERVICES SNAPSHOT */}
      <section className="py-24 px-5 sm:px-8 bg-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#8C6319] block mb-2 font-semibold">
                ✦ Three Pillars of Excellence
              </span>
              <h2 className="font-display text-4xl sm:text-5xl text-[#110E0B] font-normal">
                Human Craft. AI Speed. Web Engineering.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#8C6319] hover:text-[#110E0B] font-semibold transition-colors"
            >
              <span>Explore All {services.length} Capabilities</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(0, 6).map((service) => (
              <div
                key={service.slug}
                className="glass-card glass-card-hover rounded-2xl p-7 flex flex-col justify-between border border-[#B88E44]/30 hover:border-[#E5927F]/70"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#8C6319] font-semibold">
                      {service.pillarTitle}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#B88E44] shadow-glow" />
                  </div>
                  <h3 className="font-display text-2xl text-[#110E0B] font-semibold mb-2">
                    {service.title}
                  </h3>
                  <p className="text-xs text-[#3C3024] leading-relaxed mb-6 font-sans">
                    {service.tagline}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {service.deliverables.slice(0, 3).map((item, idx) => (
                      <li key={idx} className="text-xs text-[#110E0B] flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#8C6319] shrink-0" />
                        <span className="truncate text-[#3C3024]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#8C6319] hover:text-[#C97360] pt-4 border-t border-[#B88E44]/20 transition-colors"
                >
                  <span>Inquire About {service.title}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SELECTED WORK HORIZONTAL RAIL */}
      <section className="py-24 px-5 sm:px-8 bg-gradient-to-b from-[#F5E8D2] via-[#EEDBBF] to-[#F5E8D2] border-t border-[#B88E44]/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#8C6319] block mb-2 font-semibold">
                ✦ Portfolio Showcase
              </span>
              <h2 className="font-display text-4xl sm:text-5xl text-[#110E0B] font-normal">
                Stories Carried Across Borders
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#8C6319] hover:text-[#110E0B] font-semibold transition-colors"
            >
              <span>View Full Archive ({featuredWork.length})</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredWork.slice(0, 4).map((project) => (
              <div
                key={project.id}
                className="group relative rounded-2xl overflow-hidden bg-[#FDF9F2] border border-[#B88E44]/30 hover:border-[#E5927F]/70 transition-all duration-300 shadow-md hover:shadow-xl"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-black">
                  <Image
                    src={project.thumbnailUrl}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                  <div className="absolute top-4 left-4 z-10 bg-[#0C0A08]/85 backdrop-blur px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider text-[#FAF0D8] border border-[#E5927F]/30">
                    {project.category} · {project.format}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between text-xs font-mono text-[#73604E] mb-2 font-medium">
                    <span>{project.client}</span>
                    <span>{project.platform}</span>
                  </div>
                  <h3 className="font-display text-2xl text-[#110E0B] font-medium group-hover:text-[#8C6319] transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="text-xs text-[#3C3024] line-clamp-2 leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-[#B88E44]/20">
                    <span className="text-xs font-mono text-[#8C6319] font-medium">
                      {project.languages.join(" · ")}
                    </span>
                    <Link
                      href={`/work/${project.slug}`}
                      className="inline-flex items-center gap-1 text-xs text-[#110E0B] group-hover:text-[#C97360] font-medium transition-colors"
                    >
                      <span>Read Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. LANGUAGES MATRIX STRIP & GOLDEN INDIA MAP */}
      <section className="py-24 px-5 sm:px-8 bg-transparent border-t border-[#B88E44]/25">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#8C6319] block mb-2 font-semibold">
              ✦ 20+ Languages & Regional Dialect Matrix
            </span>
            <h2 className="font-display text-4xl sm:text-6xl text-[#110E0B] font-normal leading-tight mb-4">
              Every Story Deserves to Sound <span className="gold-gradient-text italic font-serif">Native.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#3C3024] leading-relaxed font-sans font-normal">
              Explore our pan-India acoustic coverage and global dialect studios. From broadcast Hindi to regional cinema dialects, our native voice artists deliver pristine emotional fidelity.
            </p>
          </div>

          {/* Golden Map of India Component */}
          <div className="mb-14">
            <GoldenIndiaMap />
          </div>

          {/* Language Cards Quick Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 pt-6 border-t border-[#B88E44]/25">
            {languages.slice(0, 6).map((lang) => (
              <div
                key={lang.name}
                className="glass-card p-4 rounded-xl flex flex-col justify-between border border-[#B88E44]/30 hover:border-[#E5927F]/70 transition-all text-center"
              >
                <span className="font-serif text-sm text-[#8C6319] block mb-1 font-semibold">
                  {lang.native}
                </span>
                <span className="font-display text-sm text-[#110E0B] font-medium">
                  {lang.name}
                </span>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/languages"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs font-semibold tracking-wider text-[#0C0A08] bg-gradient-to-r from-[#F5C7B8] via-[#E5927F] to-[#C97360] shadow-glow hover:scale-105 transition-all"
            >
              <Globe className="w-4 h-4" />
              <span>Explore All 20+ Dialects & World Map</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. PARTNERS ECOSYSTEM WITH ANIMATED LOGOS */}
      <PartnersSection />

      {/* 8. FAQ ACCORDION SECTION */}
      <section className="py-24 px-5 sm:px-8 bg-transparent border-t border-[#B88E44]/25">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#8C6319] block mb-2 font-semibold">
              ✦ Producer & Client Inquiries
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-[#110E0B] font-normal">
              Frequently Asked Questions
            </h2>
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      {/* 9. BOTTOM CTA BAND */}
      <section className="py-24 px-5 sm:px-8 bg-gradient-to-b from-[#EEDBBF] to-[#E3CCA6] border-t border-[#B88E44]/35 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#8C6319] mb-4 font-semibold">
            ✦ Fast-Track Your Production
          </span>
          <h2 className="font-display text-4xl sm:text-6xl text-[#110E0B] font-normal mb-6">
            Have a series, commercial, or channel to localize?
          </h2>
          <p className="text-[#3C3024] max-w-xl text-base mb-10 leading-relaxed font-sans">
            Submit your project parameters through our interactive brief form or connect directly with our founder.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-4 rounded-full text-sm font-semibold tracking-wider text-[#0C0A08] bg-gradient-to-r from-[#F5C7B8] via-[#E5927F] to-[#C97360] shadow-glow hover:scale-105 transition-all"
            >
              Start Interactive Brief
            </Link>
            <a
              href="https://wa.me/918377086807"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-full text-sm font-medium tracking-wider text-[#110E0B] border border-[#110E0B]/30 hover:border-[#110E0B] bg-[#FFF8EE]/60 hover:bg-[#FFF8EE] transition-all"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>WhatsApp +91 8377086807</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

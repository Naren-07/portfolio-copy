import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, Sparkles, PenTool, Globe, Mic, Cpu, Smartphone, PlaySquare, Film, Laptop, Code2 } from "lucide-react";
import { getServices } from "@/lib/data";

const ICON_MAP: Record<string, React.ReactNode> = {
  PenTool: <PenTool className="w-5 h-5 text-[#D4AF6A]" />,
  Globe: <Globe className="w-5 h-5 text-[#D4AF6A]" />,
  Mic: <Mic className="w-5 h-5 text-[#D4AF6A]" />,
  Cpu: <Cpu className="w-5 h-5 text-[#D4AF6A]" />,
  Smartphone: <Smartphone className="w-5 h-5 text-[#D4AF6A]" />,
  PlaySquare: <PlaySquare className="w-5 h-5 text-[#D4AF6A]" />,
  Film: <Film className="w-5 h-5 text-[#D4AF6A]" />,
  Laptop: <Laptop className="w-5 h-5 text-[#D4AF6A]" />,
  Code2: <Code2 className="w-5 h-5 text-[#D4AF6A]" />,
};

export default function ServicesPage() {
  const services = getServices();
  const humanServices = services.filter((s) => s.pillar === "human");
  const aiServices = services.filter((s) => s.pillar === "ai");
  const webServices = services.filter((s) => s.pillar === "web");

  return (
    <div className="pt-32 pb-24 px-5 sm:px-8 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="max-w-3xl mb-20">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEDBBF] border border-[#B88E44]/30 text-[#8C6319] font-mono text-xs uppercase tracking-[0.25em] mb-4">
          ✦ Comprehensive Capabilities
        </span>
        <h1 className="font-display text-5xl sm:text-7xl text-[#110E0B] font-normal leading-[1.1] mb-6">
          From Script to Screen to <span className="rose-gradient-text italic font-serif">Every Language.</span>
        </h1>
        <p className="text-[#3C3024] text-base sm:text-lg leading-relaxed font-sans font-light">
          We combine the nuanced artistry of seasoned screenwriters, native voice directors, and sound designers with high-velocity AI pipelines engineered for modern streamers and mobile audiences.
        </p>
      </div>

      {/* Pillar A: Human-Led Creative & Localization */}
      <section id="human-led" className="mb-24">
        <div className="flex items-center gap-3 pb-6 border-b border-[#B88E44]/30 mb-12">
          <span className="w-3 h-3 rounded-full bg-[#E5927F] shadow-sm" />
          <h2 className="font-display text-3xl sm:text-4xl text-[#110E0B] font-medium">
            Pillar I · Human-Led Creative & Localization Services
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {humanServices.map((service) => (
            <div
              key={service.slug}
              className="glass-card rounded-2xl p-8 flex flex-col justify-between border border-[#B88E44]/25 hover:border-[#E5927F] bg-[#FFFDF9]/85 hover:shadow-[0_16px_36px_rgba(229,146,127,0.16)] transition-all duration-300"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#0C0A08] border border-[#B88E44]/40 flex items-center justify-center mb-6 text-[#E5927F] shadow-md">
                  {ICON_MAP[service.icon] || <Sparkles className="w-5 h-5 text-[#E5927F]" />}
                </div>
                <h3 className="font-display text-2xl text-[#110E0B] font-semibold mb-3">
                  {service.title}
                </h3>
                <p className="text-xs text-[#8C6319] font-mono uppercase tracking-wider mb-4">
                  {service.tagline}
                </p>
                <p className="text-sm text-[#3C3024] leading-relaxed mb-6 font-sans">
                  {service.description}
                </p>

                <div className="pt-4 border-t border-[#B88E44]/20 mb-6">
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#73604E] mb-3">
                    Deliverables & Outputs:
                  </h4>
                  <ul className="space-y-2.5">
                    {service.deliverables.map((item, idx) => (
                      <li key={idx} className="text-xs text-[#110E0B] flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#E5927F] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Link
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                className="inline-flex items-center justify-between w-full px-5 py-3 rounded-full text-xs font-semibold tracking-wider text-[#0C0A08] bg-[#EEDBBF] hover:bg-gradient-to-r hover:from-[#F5C7B8] hover:via-[#E5927F] hover:to-[#C97360] border border-[#B88E44]/30 transition-all group"
              >
                <span>Discuss {service.title}</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Pillar B: AI-Powered Content Services */}
      <section id="ai-powered" className="mb-24">
        <div className="flex items-center gap-3 pb-6 border-b border-[#B88E44]/30 mb-12">
          <span className="w-3 h-3 rounded-full bg-[#B88E44] shadow-sm" />
          <h2 className="font-display text-3xl sm:text-4xl text-[#110E0B] font-medium">
            Pillar II · AI-Powered Content Services
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {aiServices.map((service) => (
            <div
              key={service.slug}
              className="glass-card rounded-2xl p-7 flex flex-col justify-between border border-[#B88E44]/25 hover:border-[#B88E44] bg-[#FFFDF9]/85 hover:shadow-[0_16px_36px_rgba(184,142,68,0.16)] transition-all duration-300"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#0C0A08] border border-[#B88E44]/40 flex items-center justify-center mb-6 text-[#D4AF6A] shadow-md">
                  {ICON_MAP[service.icon] || <Sparkles className="w-5 h-5 text-[#D4AF6A]" />}
                </div>
                <h3 className="font-display text-2xl text-[#110E0B] font-semibold mb-2">
                  {service.title}
                </h3>
                <p className="text-xs text-[#8C6319] font-mono uppercase tracking-wider mb-3">
                  {service.tagline}
                </p>
                <p className="text-xs text-[#3C3024] leading-relaxed mb-6 font-sans">
                  {service.description}
                </p>

                <div className="pt-4 border-t border-[#B88E44]/20 mb-6">
                  <h4 className="font-mono text-[10px] uppercase tracking-wider text-[#73604E] mb-3">
                    Deliverables:
                  </h4>
                  <ul className="space-y-2">
                    {service.deliverables.map((item, idx) => (
                      <li key={idx} className="text-xs text-[#110E0B] flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#B88E44] shrink-0 mt-0.5" />
                        <span className="leading-tight">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Link
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-full text-xs font-semibold tracking-wider text-[#0C0A08] bg-[#EEDBBF] hover:bg-gradient-to-r hover:from-[#F5C7B8] hover:via-[#E5927F] hover:to-[#C97360] border border-[#B88E44]/30 transition-all group"
              >
                <span>Inquire</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Pillar C: Web & Digital Presence Services */}
      <section id="web-digital" className="mb-24">
        <div className="flex items-center gap-3 pb-6 border-b border-[#B88E44]/30 mb-12">
          <span className="w-3 h-3 rounded-full bg-[#E5927F] shadow-sm" />
          <div>
            <h2 className="font-display text-3xl sm:text-4xl text-[#110E0B] font-medium">
              Pillar III · Web & Digital Presence
            </h2>
            <p className="text-xs font-mono uppercase tracking-wider text-[#8C6319] mt-1">
              Bespoke Studio Sites, Creator Portfolios & Interactive Media Platforms
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {webServices.map((service) => (
            <div
              key={service.slug}
              className="glass-card rounded-2xl p-8 flex flex-col justify-between border border-[#B88E44]/25 hover:border-[#E5927F] bg-[#FFFDF9]/85 hover:shadow-[0_16px_36px_rgba(229,146,127,0.16)] transition-all duration-300"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#0C0A08] border border-[#B88E44]/40 flex items-center justify-center mb-6 text-[#E5927F] shadow-md">
                  {ICON_MAP[service.icon] || <Sparkles className="w-5 h-5 text-[#E5927F]" />}
                </div>
                <h3 className="font-display text-2xl text-[#110E0B] font-semibold mb-2">
                  {service.title}
                </h3>
                <p className="text-xs text-[#8C6319] font-mono uppercase tracking-wider mb-4">
                  {service.tagline}
                </p>
                <p className="text-sm text-[#3C3024] leading-relaxed mb-6 font-sans">
                  {service.description}
                </p>

                <div className="pt-4 border-t border-[#B88E44]/20 mb-6">
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#73604E] mb-3">
                    Deliverables & Architecture:
                  </h4>
                  <ul className="space-y-2.5">
                    {service.deliverables.map((item, idx) => (
                      <li key={idx} className="text-xs text-[#110E0B] flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#E5927F] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Link
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                className="inline-flex items-center justify-between w-full px-5 py-3 rounded-full text-xs font-semibold tracking-wider text-[#0C0A08] bg-gradient-to-r from-[#F5C7B8] via-[#E5927F] to-[#C97360] shadow-[0_10px_25px_rgba(229,146,127,0.35)] hover:shadow-[0_14px_32px_rgba(229,146,127,0.5)] transition-all"
              >
                <span>Launch Web Project · {service.title}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA Box - 20% Obsidian & Rose Gold Luxury Anchor */}
      <div className="rounded-3xl p-10 sm:p-14 text-center bg-gradient-to-b from-[#140F0B] via-[#1A130C] to-[#0E0B08] border border-[#B88E44]/40 shadow-2xl relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[radial-gradient(circle,rgba(212,175,106,0.12)_0%,transparent_70%)] pointer-events-none" />
        <div className="relative z-10">
          <h3 className="font-display text-3xl sm:text-5xl text-[#FBF6EE] font-normal mb-4">
            Need a tailored multi-format <span className="rose-gradient-text italic font-serif">production pipeline?</span>
          </h3>
          <p className="text-[#D9CBBF] text-sm sm:text-base max-w-xl mx-auto mb-8 font-sans font-light">
            We structure customized production agreements, episodic volume tiers, and dedicated recording bays for streaming networks and high-growth digital creators.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-semibold tracking-wider text-[#0C0A08] bg-gradient-to-r from-[#F5C7B8] via-[#E5927F] to-[#C97360] shadow-[0_10px_25px_rgba(229,146,127,0.35)] hover:shadow-[0_14px_32px_rgba(229,146,127,0.5)] hover:scale-105 transition-all"
          >
            <span>Submit Project Specifications</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

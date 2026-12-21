import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getProjectBySlug, getProjects } from "@/lib/data";
import { ArrowLeft, ArrowUpRight, Play, CheckCircle2, Globe, Film, Award, Clock } from "lucide-react";

import { getVideoObjectJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  const projects = getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const allProjects = getProjects();
  const currentIndex = allProjects.findIndex((p) => p.slug === slug);
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];
  const videoJsonLd = getVideoObjectJsonLd(project);

  return (
    <article className="pt-28 pb-24 px-5 sm:px-8 max-w-5xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd) }}
      />
      {/* Back button */}
      <div className="mb-8">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#73604E] hover:text-[#8C6319] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Archive</span>
        </Link>
      </div>

      {/* Header Meta */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <span className="px-3.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-[#EEDBBF] text-[#8C6319] border border-[#B88E44]/30 font-medium">
          {project.category}
        </span>
        <span className="font-mono text-xs text-[#73604E]">
          {project.client} · {project.platform}
        </span>
      </div>

      <h1 className="font-display text-4xl sm:text-6xl text-[#110E0B] font-normal leading-tight mb-8">
        {project.title}
      </h1>

      {/* Hero Visual Poster / Player (20% Obsidian Contrast Video Frame) */}
      <div className="relative w-full aspect-video rounded-3xl overflow-hidden bg-[#0C0A08] border border-[#B88E44]/40 shadow-2xl mb-14 group">
        <Image
          src={project.posterUrl || project.thumbnailUrl}
          alt={project.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <a
          href={project.videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 flex items-center justify-center group-hover:scale-105 transition-transform"
          aria-label="Watch video reel"
        >
          <div className="w-20 h-20 rounded-full bg-gradient-to-r from-[#F5C7B8] via-[#E5927F] to-[#C97360] text-[#0C0A08] flex items-center justify-center shadow-[0_10px_30px_rgba(229,146,127,0.45)]">
            <Play className="w-8 h-8 fill-current ml-1" />
          </div>
        </a>
      </div>

      {/* Quick Specs Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 rounded-2xl bg-[#FFFDF9]/85 border border-[#B88E44]/25 shadow-sm mb-16">
        <div>
          <span className="font-mono text-[10px] uppercase text-[#73604E] block mb-1">
            Client / Platform
          </span>
          <span className="font-display text-base text-[#110E0B] font-medium">
            {project.client}
          </span>
        </div>
        <div>
          <span className="font-mono text-[10px] uppercase text-[#73604E] block mb-1">
            Format & Aspect
          </span>
          <span className="font-display text-base text-[#110E0B] font-medium">
            {project.format}
          </span>
        </div>
        <div>
          <span className="font-mono text-[10px] uppercase text-[#73604E] block mb-1">
            Duration / Scope
          </span>
          <span className="font-display text-base text-[#110E0B] font-medium">
            {project.duration || "Multi-Episode Series"}
          </span>
        </div>
        <div>
          <span className="font-mono text-[10px] uppercase text-[#73604E] block mb-1">
            Languages Delivered
          </span>
          <span className="font-display text-base text-[#E5927F] font-semibold">
            {project.languages.length} Dialects
          </span>
        </div>
      </div>

      {/* Case Study Story Breakdown: Challenge -> Approach -> Results */}
      <div className="space-y-12 mb-16">
        <section className="glass-card p-8 rounded-2xl border border-[#B88E44]/25 bg-[#FFFDF9]/85 shadow-sm">
          <span className="font-mono text-xs uppercase tracking-widest text-[#8C6319] block mb-2 font-medium">
            01 · The Creative Challenge
          </span>
          <p className="text-[#3C3024] leading-relaxed text-base font-sans font-light">
            {project.challenge}
          </p>
        </section>

        <section className="glass-card p-8 rounded-2xl border border-[#B88E44]/25 bg-[#FFFDF9]/85 shadow-sm">
          <span className="font-mono text-xs uppercase tracking-widest text-[#8C6319] block mb-2 font-medium">
            02 · Studio Approach & Direction
          </span>
          <p className="text-[#3C3024] leading-relaxed text-base font-sans font-light">
            {project.approach}
          </p>
        </section>

        <section className="glass-card p-8 rounded-2xl border border-[#B88E44]/25 bg-[#FFFDF9]/85 shadow-sm">
          <span className="font-mono text-xs uppercase tracking-widest text-[#E5927F] block mb-2 font-medium">
            03 · Measured Impact & Results
          </span>
          <p className="text-[#110E0B] leading-relaxed text-base font-sans font-medium">
            {project.results}
          </p>
        </section>
      </div>

      {/* Credits Slate (20% Obsidian Contrast Slate) */}
      <section className="p-8 rounded-2xl bg-gradient-to-b from-[#140F0B] via-[#1A130C] to-[#0E0B08] border border-[#B88E44]/40 shadow-2xl mb-16">
        <h3 className="font-mono text-xs uppercase tracking-widest text-[#E5927F] mb-6 font-medium">
          Production Credits Slate
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {project.credits.map((c, i) => (
            <div key={i}>
              <span className="font-mono text-[10px] uppercase text-[#D4AF6A] block mb-1">
                {c.role}
              </span>
              <span className="font-display text-lg text-[#FBF6EE] font-medium">
                {c.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Next Project Footer Bar */}
      <div className="pt-8 border-t border-[#B88E44]/30 flex items-center justify-between">
        <div>
          <span className="font-mono text-[10px] uppercase text-[#73604E] block">
            Next Case Study
          </span>
          <Link
            href={`/work/${nextProject.slug}`}
            className="font-display text-2xl text-[#110E0B] hover:text-[#8C6319] transition-colors"
          >
            {nextProject.title} →
          </Link>
        </div>
        <Link
          href={`/contact?projectRef=${encodeURIComponent(project.title)}`}
          className="px-6 py-3 rounded-full text-xs font-semibold tracking-wider text-[#0C0A08] bg-gradient-to-r from-[#F5C7B8] via-[#E5927F] to-[#C97360] shadow-[0_8px_20px_rgba(229,146,127,0.3)] hover:shadow-[0_12px_28px_rgba(229,146,127,0.45)] transition-all"
        >
          Discuss Similar Project
        </Link>
      </div>
    </article>
  );
}

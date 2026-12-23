"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Project, VideoFormat } from "@/lib/types";
import { Play, ArrowUpRight, Film, Smartphone, Headphones } from "lucide-react";
import VideoModal from "@/components/VideoModal";

interface WorkFilterGridProps {
  projects: Project[];
}

const CATEGORIES = [
  "All",
  "OTT Dubbing",
  "AI Micro-Drama",
  "Audio Drama",
  "Brand Film",
  "YouTube Growth",
];

export default function WorkFilterGrid({ projects }: WorkFilterGridProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeVideo, setActiveVideo] = useState<{
    url: string;
    title: string;
    posterUrl: string;
    format: VideoFormat;
  } | null>(null);

  const filtered = projects.filter((p) => {
    if (selectedCategory === "All") return true;
    return p.category === selectedCategory;
  });

  return (
    <>
      {/* Category Filter Pills */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-4 mb-10 scrollbar-none">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2.5 rounded-full text-xs font-medium tracking-wider uppercase whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? "bg-gradient-to-r from-[#F5C7B8] via-[#E5927F] to-[#C97360] text-[#0C0A08] font-bold shadow-glow"
                : "bg-[#FAF0E0] text-[#110E0B] border border-[#B88E44]/35 hover:border-[#110E0B]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((project) => (
          <div
            key={project.id}
            className="group relative flex flex-col rounded-2xl overflow-hidden bg-[#FDF9F2] border border-[#B88E44]/30 hover:border-[#E5927F]/70 transition-all duration-300 shadow-md hover:shadow-xl"
          >
            {/* Visual Card / Poster */}
            <div className={`relative w-full overflow-hidden bg-black ${
              project.format === "9:16" ? "aspect-[9/16] max-h-[460px]" : "aspect-video"
            }`}>
              <Image
                src={project.thumbnailUrl}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

              {/* Format Badge Top Left */}
              <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-[#0C0A08]/85 backdrop-blur-md px-3 py-1 rounded-full border border-[#E5927F]/30">
                {project.format === "9:16" && <Smartphone className="w-3 h-3 text-[#E5927F]" />}
                {project.format === "16:9" && <Film className="w-3 h-3 text-[#E5927F]" />}
                {project.format === "AUDIO" && <Headphones className="w-3 h-3 text-[#E5927F]" />}
                <span className="font-mono text-[10px] uppercase text-[#FAF0D8] tracking-wider font-semibold">
                  {project.category}
                </span>
              </div>

              {/* Play Button Trigger */}
              <button
                type="button"
                onClick={() =>
                  setActiveVideo({
                    url: project.videoUrl,
                    title: project.title,
                    posterUrl: project.posterUrl || project.thumbnailUrl,
                    format: project.format,
                  })
                }
                className="absolute inset-0 flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100 transition-opacity bg-black/25 sm:bg-black/40"
                aria-label={`Play showreel for ${project.title}`}
              >
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#F5C7B8] via-[#E5927F] to-[#C97360] text-[#0C0A08] flex items-center justify-center shadow-glow transform scale-95 sm:scale-90 sm:group-hover:scale-100 transition-transform">
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                </div>
              </button>
            </div>

            {/* Content Details */}
            <div className="p-6 flex flex-col flex-grow justify-between bg-[#FDF9F2]">
              <div>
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
              </div>

              {/* Footer: Languages Chips & Case Study Link */}
              <div className="pt-4 border-t border-[#B88E44]/20 flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {project.languages.slice(0, 3).map((lang) => (
                    <span
                      key={lang}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#FAF0E0] text-[#8C6319] border border-[#B88E44]/25 font-medium"
                    >
                      {lang}
                    </span>
                  ))}
                  {project.languages.length > 3 && (
                    <span className="text-[10px] font-mono text-[#73604E]">
                      +{project.languages.length - 3} more
                    </span>
                  )}
                </div>

                <Link
                  href={`/work/${project.slug}`}
                  className="inline-flex items-center gap-1 text-xs text-[#8C6319] hover:text-[#C97360] transition-colors font-semibold shrink-0"
                >
                  <span>Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Video Lightbox Modal */}
      {activeVideo && (
        <VideoModal
          isOpen={true}
          onClose={() => setActiveVideo(null)}
          videoUrl={activeVideo.url}
          title={activeVideo.title}
          posterUrl={activeVideo.posterUrl}
          format={activeVideo.format}
        />
      )}
    </>
  );
}

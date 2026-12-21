import { getProjects } from "@/lib/data";
import WorkFilterGrid from "@/components/WorkFilterGrid";

export default function WorkPage() {
  const projects = getProjects();

  return (
    <div className="pt-32 pb-24 px-5 sm:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="max-w-3xl mb-14">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEDBBF] border border-[#B88E44]/30 text-[#8C6319] font-mono text-xs uppercase tracking-[0.25em] mb-4">
          ✦ Selected Production Archive
        </span>
        <h1 className="font-display text-5xl sm:text-7xl text-[#110E0B] font-normal leading-[1.1] mb-6">
          Selected Work & <span className="rose-gradient-text italic font-serif">Case Studies</span>
        </h1>
        <p className="text-[#3C3024] text-base sm:text-lg leading-relaxed font-sans font-light">
          Explore our productions across full-cast OTT dubbing, 9:16 vertical AI micro-dramas, immersive spatial audio dramas, and high-retention creator series.
        </p>
      </div>

      {/* Filterable Grid Component */}
      <WorkFilterGrid projects={projects} />
    </div>
  );
}

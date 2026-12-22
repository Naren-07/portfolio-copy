"use client";

import { useState } from "react";
import { Language } from "@/lib/types";
import { X } from "lucide-react";

interface LanguageMapProps {
  languages: Language[];
}

export default function LanguageMap({ languages }: LanguageMapProps) {
  const [activeFilter, setActiveFilter] = useState<"all" | "indian" | "international">("all");
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null);

  const filtered = languages.filter((l) => {
    if (activeFilter === "all") return true;
    return l.group === activeFilter;
  });

  return (
    <div className="flex flex-col gap-8">
      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={() => setActiveFilter("all")}
          className={`px-5 py-2.5 rounded-full text-xs font-medium tracking-wider uppercase transition-all duration-300 hover:-translate-y-0.5 ${
            activeFilter === "all"
              ? "bg-gradient-to-r from-[#F5C7B8] via-[#E5927F] to-[#C97360] text-[#0C0A08] shadow-[0_6px_20px_rgba(229,146,127,0.38)] font-semibold scale-[1.03]"
              : "bg-[#EEDBBF] text-[#3C3024] border border-[#B88E44]/30 hover:border-[#8C6319]"
          }`}
        >
          All Languages ({languages.length})
        </button>
        <button
          onClick={() => setActiveFilter("indian")}
          className={`px-5 py-2.5 rounded-full text-xs font-medium tracking-wider uppercase transition-all duration-300 hover:-translate-y-0.5 ${
            activeFilter === "indian"
              ? "bg-gradient-to-r from-[#F5C7B8] via-[#E5927F] to-[#C97360] text-[#0C0A08] shadow-[0_6px_20px_rgba(229,146,127,0.38)] font-semibold scale-[1.03]"
              : "bg-[#EEDBBF] text-[#3C3024] border border-[#B88E44]/30 hover:border-[#8C6319]"
          }`}
        >
          Indian Dialects (9)
        </button>
        <button
          onClick={() => setActiveFilter("international")}
          className={`px-5 py-2.5 rounded-full text-xs font-medium tracking-wider uppercase transition-all duration-300 hover:-translate-y-0.5 ${
            activeFilter === "international"
              ? "bg-gradient-to-r from-[#F5C7B8] via-[#E5927F] to-[#C97360] text-[#0C0A08] shadow-[0_6px_20px_rgba(229,146,127,0.38)] font-semibold scale-[1.03]"
              : "bg-[#EEDBBF] text-[#3C3024] border border-[#B88E44]/30 hover:border-[#8C6319]"
          }`}
        >
          International (12)
        </button>
      </div>

      {/* Selected Language Popup Card */}
      {selectedLanguage && (
        <div
          key={selectedLanguage.name}
          className="glass-card px-6 py-4 rounded-2xl border border-[#B88E44]/50 bg-[#FFFDF9]/95 shadow-xl max-w-xl mx-auto w-full flex items-start justify-between gap-4 animate-card-popup"
        >
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#8C6319] block mb-1">
              {selectedLanguage.group === "indian" ? "Indian Regional Dialect" : "International Territory"}
            </span>
            <div className="flex items-center gap-2.5">
              <span className="text-2xl font-display font-semibold text-[#110E0B]">
                {selectedLanguage.name}
              </span>
              <span className="text-base text-[#8C6319] font-serif font-medium">
                ({selectedLanguage.native})
              </span>
            </div>
            {selectedLanguage.description && (
              <p className="text-xs text-[#3C3024] mt-1.5 font-sans leading-relaxed">
                {selectedLanguage.description}
              </p>
            )}
          </div>
          <button
            onClick={() => setSelectedLanguage(null)}
            className="p-1.5 rounded-full text-[#73604E] hover:text-[#110E0B] hover:bg-[#EEDBBF]/60 transition-colors shrink-0"
            aria-label="Close language details"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Language Chips Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
        {filtered.map((lang) => {
          const isSelected = selectedLanguage?.name === lang.name;
          return (
            <button
              key={lang.name}
              onClick={() => setSelectedLanguage(lang)}
              className={`p-4 rounded-xl text-left border flex flex-col justify-between card-interactive ${
                isSelected
                  ? "bg-[#0C0A08] border-[#D4AF6A] shadow-[0_12px_28px_rgba(184,142,68,0.28)] scale-[1.03]"
                  : "bg-[#FFFDF9]/88 border-[#B88E44]/25 hover:border-[#D4AF6A] hover:bg-[#FFFDF9] shadow-sm"
              }`}
            >
              <div className="flex items-center justify-between gap-1 mb-2">
                <span className={`font-mono text-[10px] uppercase tracking-wider ${isSelected ? "text-[#D4AF6A]" : "text-[#73604E]"}`}>
                  {lang.code.toUpperCase()}
                </span>
                <span className={`font-serif text-sm ${isSelected ? "text-[#F0D28C]" : "text-[#8C6319]"}`}>
                  {lang.native}
                </span>
              </div>
              <span className={`font-display text-base font-semibold ${isSelected ? "text-[#F7EEDF]" : "text-[#110E0B]"}`}>
                {lang.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

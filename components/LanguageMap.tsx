"use client";

import { useState } from "react";
import { Language } from "@/lib/types";
import { Globe, MapPin, Sparkles } from "lucide-react";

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
    <div className="flex flex-col gap-10">
      {/* Interactive Map Canvas Container (20% Obsidian Contrast Spotlight) */}
      <div className="relative w-full aspect-[21/9] min-h-[300px] sm:min-h-[420px] rounded-3xl overflow-hidden bg-[#0C0A08] border border-[#B88E44]/40 shadow-2xl flex items-center justify-center p-6">
        {/* Subtle grid background */}
        <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,rgba(212,175,106,0.3)_1px,transparent_1px),linear-gradient(to_bottom,rgba(212,175,106,0.3)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem]" />

        {/* Global Connection SVG */}
        <svg
          viewBox="0 0 1000 450"
          className="w-full h-full relative z-10"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Subtle World Map Silhouette Points */}
          <g opacity="0.45" fill="#D4AF6A">
            {/* North America */}
            <circle cx="220" cy="140" r="14" />
            <circle cx="250" cy="160" r="10" />
            <circle cx="190" cy="180" r="12" />
            {/* South America */}
            <circle cx="310" cy="300" r="16" />
            <circle cx="330" cy="340" r="12" />
            {/* Europe */}
            <circle cx="510" cy="130" r="14" />
            <circle cx="530" cy="150" r="12" />
            {/* Middle East */}
            <circle cx="580" cy="200" r="12" />
            {/* Africa */}
            <circle cx="530" cy="260" r="16" />
            <circle cx="560" cy="320" r="14" />
            {/* Southeast Asia */}
            <circle cx="760" cy="250" r="14" />
            <circle cx="790" cy="270" r="12" />
            {/* East Asia */}
            <circle cx="780" cy="160" r="14" />
            {/* Australia */}
            <circle cx="830" cy="350" r="16" />
          </g>

          {/* India Hub (Core Pulsing Node) */}
          <g>
            <circle cx="670" cy="225" r="28" fill="#D4AF6A" fillOpacity="0.2" className="animate-ping" />
            <circle cx="670" cy="225" r="18" fill="#D4AF6A" fillOpacity="0.35" />
            <circle cx="670" cy="225" r="8" fill="#F5C7B8" />
            <text x="670" y="260" textAnchor="middle" fill="#F7EEDF" fontSize="11" fontFamily="sans-serif" letterSpacing="2" fontWeight="600">
              INDIA HUB
            </text>
          </g>

          {/* Radiating Arcs from India to Global Hubs */}
          <path
            d="M 670 225 Q 450 60 220 140"
            stroke="url(#arcGradientRose)"
            strokeWidth="1.5"
            strokeDasharray="6 4"
            opacity="0.85"
          />
          <path
            d="M 670 225 Q 570 120 510 130"
            stroke="url(#arcGradientGold)"
            strokeWidth="1.5"
            strokeDasharray="6 4"
            opacity="0.85"
          />
          <path
            d="M 670 225 Q 620 180 580 200"
            stroke="url(#arcGradientRose)"
            strokeWidth="1.5"
            strokeDasharray="6 4"
            opacity="0.85"
          />
          <path
            d="M 670 225 Q 720 220 760 250"
            stroke="url(#arcGradientGold)"
            strokeWidth="1.5"
            strokeDasharray="6 4"
            opacity="0.85"
          />
          <path
            d="M 670 225 Q 500 240 310 300"
            stroke="url(#arcGradientRose)"
            strokeWidth="1.5"
            strokeDasharray="6 4"
            opacity="0.85"
          />

          <defs>
            <linearGradient id="arcGradientRose" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E5927F" stopOpacity="1" />
              <stop offset="100%" stopColor="#F5C7B8" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="arcGradientGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D4AF6A" stopOpacity="1" />
              <stop offset="100%" stopColor="#8C6319" stopOpacity="0.3" />
            </linearGradient>
          </defs>
        </svg>

        {/* Selected Language Floating Card */}
        {selectedLanguage && (
          <div className="absolute bottom-6 left-6 z-20 glass-card px-5 py-3.5 rounded-xl border border-[#B88E44]/40 bg-[#FFFDF9]/95 shadow-xl animate-in fade-in duration-150">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#8C6319] block">
              {selectedLanguage.group === "indian" ? "Indian Regional" : "International Territory"}
            </span>
            <div className="flex items-center gap-2">
              <span className="text-xl font-display font-semibold text-[#110E0B]">
                {selectedLanguage.name}
              </span>
              <span className="text-base text-[#E5927F] font-serif">
                ({selectedLanguage.native})
              </span>
            </div>
            {selectedLanguage.description && (
              <p className="text-xs text-[#3C3024] mt-1 max-w-xs font-sans">
                {selectedLanguage.description}
              </p>
            )}
          </div>
        )}

        <div className="absolute top-6 right-6 z-20 flex items-center gap-2 bg-[#0C0A08]/90 px-4 py-2 rounded-full border border-[#B88E44]/40 shadow-md">
          <Globe className="w-3.5 h-3.5 text-[#E5927F]" />
          <span className="font-mono text-[11px] text-[#F7EEDF] tracking-wider uppercase">
            20+ Simultaneous Dialects
          </span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={() => setActiveFilter("all")}
          className={`px-5 py-2.5 rounded-full text-xs font-medium tracking-wider uppercase transition-all ${
            activeFilter === "all"
              ? "bg-gradient-to-r from-[#F5C7B8] via-[#E5927F] to-[#C97360] text-[#0C0A08] shadow-[0_4px_16px_rgba(229,146,127,0.35)] font-semibold"
              : "bg-[#EEDBBF] text-[#3C3024] border border-[#B88E44]/30 hover:border-[#8C6319]"
          }`}
        >
          All Languages ({languages.length})
        </button>
        <button
          onClick={() => setActiveFilter("indian")}
          className={`px-5 py-2.5 rounded-full text-xs font-medium tracking-wider uppercase transition-all ${
            activeFilter === "indian"
              ? "bg-gradient-to-r from-[#F5C7B8] via-[#E5927F] to-[#C97360] text-[#0C0A08] shadow-[0_4px_16px_rgba(229,146,127,0.35)] font-semibold"
              : "bg-[#EEDBBF] text-[#3C3024] border border-[#B88E44]/30 hover:border-[#8C6319]"
          }`}
        >
          Indian Dialects (9)
        </button>
        <button
          onClick={() => setActiveFilter("international")}
          className={`px-5 py-2.5 rounded-full text-xs font-medium tracking-wider uppercase transition-all ${
            activeFilter === "international"
              ? "bg-gradient-to-r from-[#F5C7B8] via-[#E5927F] to-[#C97360] text-[#0C0A08] shadow-[0_4px_16px_rgba(229,146,127,0.35)] font-semibold"
              : "bg-[#EEDBBF] text-[#3C3024] border border-[#B88E44]/30 hover:border-[#8C6319]"
          }`}
        >
          International (12)
        </button>
      </div>

      {/* Language Chips Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
        {filtered.map((lang) => {
          const isSelected = selectedLanguage?.name === lang.name;
          return (
            <button
              key={lang.name}
              onClick={() => setSelectedLanguage(lang)}
              className={`p-4 rounded-xl text-left transition-all duration-200 border flex flex-col justify-between ${
                isSelected
                  ? "bg-[#0C0A08] border-[#E5927F] shadow-[0_8px_20px_rgba(229,146,127,0.25)] scale-[1.02]"
                  : "bg-[#FFFDF9]/85 border-[#B88E44]/25 hover:border-[#E5927F]/60 hover:bg-[#FFFDF9] shadow-sm"
              }`}
            >
              <div className="flex items-center justify-between gap-1 mb-2">
                <span className={`font-mono text-[10px] uppercase tracking-wider ${isSelected ? "text-[#D4AF6A]" : "text-[#73604E]"}`}>
                  {lang.code.toUpperCase()}
                </span>
                <span className={`font-serif text-sm ${isSelected ? "text-[#E5927F]" : "text-[#8C6319]"}`}>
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

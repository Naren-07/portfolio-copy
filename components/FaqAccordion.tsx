"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FaqItem } from "@/lib/types";

interface FaqAccordionProps {
  items: FaqItem[];
}

export default function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="flex flex-col gap-4 max-w-4xl mx-auto">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className={`rounded-xl border transition-all duration-300 overflow-hidden ${
              isOpen
                ? "bg-[#FDF9F2] border-[#E5927F]/60 shadow-[0_8px_30px_rgba(184,142,68,0.15)]"
                : "bg-[#FAF0E0]/80 border-[#B88E44]/25 hover:border-[#B88E44]/50"
            }`}
          >
            <button
              onClick={() => toggle(idx)}
              className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 transition-colors"
              aria-expanded={isOpen}
            >
              <span className="font-display text-lg sm:text-xl text-[#110E0B] font-medium">
                {item.question}
              </span>
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center border transition-transform duration-300 shrink-0 ${
                  isOpen
                    ? "rotate-180 bg-gradient-to-r from-[#F5C7B8] via-[#E5927F] to-[#C97360] text-[#0C0A08] border-[#E5927F] shadow-sm"
                    : "bg-transparent text-[#73604E] border-[#B88E44]/30"
                }`}
              >
                <ChevronDown className="w-4 h-4" />
              </div>
            </button>
            {isOpen && (
              <div className="px-6 pb-6 text-sm text-[#3C3024] leading-relaxed animate-in fade-in duration-200 border-t border-[#B88E44]/15 pt-4">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

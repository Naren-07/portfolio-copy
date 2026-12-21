import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[85vh] flex flex-col items-center justify-center text-center px-5 py-24">
      <div className="relative w-20 h-20 mb-8 rounded-full overflow-hidden border border-[#D4AF6A] shadow-glow">
        <Image
          src="/assets/echobridge-emblem.jpg"
          alt="EchoBridge Studio"
          fill
          className="object-cover"
        />
      </div>

      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEDBBF] border border-[#B88E44]/30 text-[#8C6319] font-mono text-xs uppercase tracking-[0.25em] mb-4">
        Error 404 · Sequence Not Found
      </span>
      <h1 className="font-display text-5xl sm:text-7xl text-[#110E0B] font-normal mb-6">
        Scene Missing <span className="rose-gradient-text italic">From Reel.</span>
      </h1>
      <p className="text-[#3C3024] max-w-md mx-auto text-base leading-relaxed mb-10 font-sans font-light">
        The story or page you are searching for has moved, expired, or exists under another dialect route.
      </p>

      <Link
        href="/"
        className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-xs font-semibold tracking-wider text-[#0C0A08] bg-gradient-to-r from-[#F5C7B8] via-[#E5927F] to-[#C97360] shadow-[0_10px_25px_rgba(229,146,127,0.35)] hover:shadow-[0_14px_32px_rgba(229,146,127,0.5)] hover:scale-105 transition-all"
      >
        <Home className="w-4 h-4" />
        <span>Return to Studio Home</span>
      </Link>
    </div>
  );
}

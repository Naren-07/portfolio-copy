"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, X, ArrowUpRight, Sparkles } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "Languages", href: "/languages" },
    { label: "Studio", href: "/studio" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#F7EEDF]/94 backdrop-blur-md border-b border-[#B88E44]/25 py-3 shadow-[0_8px_30px_rgba(184,142,68,0.12)]"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          {/* Logo & Brand Emblem */}
          <Link href="/" className="flex items-center gap-3.5 group select-none">
            <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#B88E44] group-hover:border-[#E5927F] transition-colors shadow-glow shrink-0">
              <Image
                src="/assets/echobridge-emblem.jpg"
                alt="EchoBridge Studio Emblem"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-lg tracking-[0.2em] font-medium text-[#110E0B] group-hover:text-[#8C6319] transition-colors uppercase leading-tight">
                EchoBridge
              </span>
              <span className="text-[9px] tracking-[0.32em] font-mono text-[#8C6319] uppercase leading-tight">
                Studio
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links with Equal Spacing */}
          <nav className="hidden lg:flex items-center gap-[var(--nav-gap)]">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs uppercase tracking-[0.2em] transition-colors relative py-1.5 select-none ${
                    isActive
                      ? "text-[#8C6319] font-semibold"
                      : "text-[#3C3024] hover:text-[#110E0B]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#E5927F] to-[#B88E44]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Action Buttons with Equal Height & Precise Spacing */}
          <div className="hidden md:flex items-center gap-[var(--cta-gap)]">
            {/* Outline Button: Join Roster */}
            <Link
              href="/join-roster"
              className="h-[var(--btn-h)] px-[var(--btn-px)] rounded-full text-xs font-medium tracking-wider text-[#110E0B] border border-[#B88E44]/45 hover:border-[#110E0B] hover:bg-[#EEDBBF] transition-all duration-300 flex items-center justify-center whitespace-nowrap active:scale-[0.98]"
            >
              <span>Join Roster</span>
            </Link>

            {/* Filled Button: Start a Project (Rose Gold & Obsidian Contrast) */}
            <Link
              href="/contact"
              className="h-[var(--btn-h)] px-[var(--btn-px)] rounded-full text-xs font-semibold tracking-wider text-[#0C0A08] bg-gradient-to-r from-[#F5C7B8] via-[#E5927F] to-[#C97360] shadow-glow hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#0C0A08]" />
              <span>Start a Project</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#110E0B] hover:text-[#8C6319] transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#F7EEDF]/98 backdrop-blur-2xl flex flex-col justify-between p-8 pt-28 lg:hidden animate-in fade-in duration-200">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-2xl font-display tracking-widest uppercase transition-colors flex items-center justify-between ${
                    isActive ? "text-[#8C6319]" : "text-[#110E0B]"
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-5 h-5 text-[#73604E]" />
                </Link>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 pt-6 border-t border-[#B88E44]/25">
            <Link
              href="/join-roster"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center h-12 rounded-full text-xs font-medium tracking-wider text-[#110E0B] border border-[#B88E44]/45 flex items-center justify-center hover:bg-[#EEDBBF]"
            >
              Join Talent Roster
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center h-12 rounded-full text-xs font-semibold tracking-wider text-[#0C0A08] bg-gradient-to-r from-[#F5C7B8] via-[#E5927F] to-[#C97360] shadow-glow flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#0C0A08]" />
              <span>Start a Project</span>
            </Link>
            <p className="text-center font-mono text-[11px] text-[#73604E] mt-2">
              echobridge.studio6@gmail.com · +91 8377086807
            </p>
          </div>
        </div>
      )}
    </>
  );
}

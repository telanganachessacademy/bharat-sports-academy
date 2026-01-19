"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone, Mail, ExternalLink, ChevronRight, Trophy, ShieldCheck } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface NavItem {
  name: string;
  href: string;
  hasDropdown?: boolean;
  dropdownItems?: { name: string; href: string }[];
  isExternal?: boolean;
}

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems: NavItem[] = [
    { name: "Home", href: "/" },
    {
      name: "ONLINE COACHING",
      href: "https://svc-ui-7.netlify.app/login",
      isExternal: true,
    },
    {
      name: "EVENTS",
      href: "https://www.telanganachessacademy.com/events",
      isExternal: true,
    },
    { name: "Courses", href: "/courses" },
    { name: "Our Coaches", href: "/coaches" },
    { name: "Gallery", href: "/gallery" },
    { name: "Blogs", href: "/blogs" },
    { name: "CONTACT", href: "/contact" },
  ];

  return (
    <header 
      className={`fixed w-full z-50 top-0 left-0 transition-all duration-500 ${
        isScrolled 
          ? "bg-slate-900/95 backdrop-blur-md shadow-2xl py-3 border-b border-amber-500/30" 
          : "bg-transparent py-6"
      }`}
    >
      {/* --- ELITE TOP BAR --- */}
      <div className={`overflow-hidden transition-all duration-500 ${isScrolled ? "h-0 opacity-0" : "h-auto opacity-100 mb-4"}`}>
        <div className="container mx-auto max-w-7xl px-6 flex justify-between items-center text-[11px] font-bold tracking-[0.15em] text-slate-400">
          <div className="flex items-center gap-6">
            <a href="tel:+919864646481" className="flex items-center hover:text-amber-500 transition-colors">
              <Phone className="w-3.5 h-3.5 text-amber-500 mr-2" />
              +91 9864646481
            </a>
            <a href="mailto:telanganachessacademy@gmail.com" className="hidden md:flex items-center hover:text-amber-500 transition-colors">
              <Mail className="w-3.5 h-3.5 text-amber-500 mr-2" />
              ADMIN@TSA.EDU
            </a>
          </div>
          <div className="flex items-center gap-2 text-amber-500 bg-amber-500/10 px-4 py-1.5 rounded-full border border-amber-500/20">
             <ShieldCheck className="w-3.5 h-3.5 fill-amber-500/20" />
             <span className="uppercase tracking-widest text-[9px]">Governing Body Certified</span>
          </div>
        </div>
      </div>

      {/* --- MAIN NAVIGATION --- */}
      <div className="container mx-auto max-w-7xl px-6 flex items-center justify-between">
        
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-4 group shrink-0">
          <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-white shadow-xl border-2 border-amber-500/50 p-0.5 group-hover:rotate-3 transition-transform">
            <Image
              src="/logo.jpeg"
              alt="Logo"
              width={48}
              height={48}
              className="object-cover w-full h-full"
            />
          </div>
          <div className="flex flex-col">
            <span className={`text-xl md:text-2xl font-black tracking-tighter transition-colors ${isScrolled ? "text-white" : "text-slate-900"}`}>
              TELANGANA <span className="text-amber-500 italic">SPORTS</span>
            </span>
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-amber-500/80">Academy</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-2">
          {navItems.map((item) => (
            <div key={item.name} className="relative group">
              {item.isExternal ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-4 py-2 text-[12px] font-black uppercase tracking-wider flex items-center gap-1.5 transition-all
                    ${isScrolled ? "text-slate-300 hover:text-amber-400" : "text-slate-600 hover:text-amber-600"}`}
                >
                  {item.name}
                  <ExternalLink className="w-3 h-3 opacity-40" />
                </a>
              ) : (
                <Link
                  href={item.href}
                  className={`px-4 py-2 text-[12px] font-black uppercase tracking-wider transition-all
                    ${isScrolled ? "text-slate-300 hover:text-amber-400" : "text-slate-600 hover:text-amber-600"}`}
                >
                  {item.name}
                </Link>
              )}
              {/* Gold Underline Indicator */}
              <span className="absolute bottom-0 left-4 w-0 h-0.5 bg-amber-500 transition-all group-hover:w-2/3" />
            </div>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={`lg:hidden p-3 rounded-xl transition-all shadow-lg
            ${isScrolled 
              ? "bg-amber-500 text-slate-900" 
              : "bg-slate-900 text-white hover:bg-amber-500"}`}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* --- MOBILE OVERLAY --- */}
      <div
        className={`fixed inset-0 bg-slate-900 transition-all duration-700 lg:hidden pt-32 px-8
          ${isMobileMenuOpen 
            ? "translate-x-0 opacity-100 z-40 pointer-events-auto" 
            : "translate-x-full opacity-0 z-[-1] pointer-events-none"}
        `}
      >
        <div className="space-y-4">
          <div className="text-amber-500/50 text-[10px] font-black tracking-[0.5em] uppercase mb-8">Navigation Menu</div>
          {navItems.map((item, idx) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-between py-4 border-b border-slate-800 text-lg font-black text-white group"
            >
              <span className="group-hover:text-amber-500 transition-colors uppercase tracking-tight">
                {item.name}
              </span>
              <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-amber-500 transition-all">
                <ChevronRight className="w-4 h-4 text-white" />
              </div>
            </Link>
          ))}
          
          <div className="pt-10 flex flex-col gap-4">
             <div className="flex items-center gap-3 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-500">
                <Trophy className="w-5 h-5" />
                <span className="text-xs font-black uppercase tracking-widest">Enroll for 2024 Season</span>
             </div>
          </div>
        </div>
      </div>
    </header>
  );
}
"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone, Mail, ExternalLink, ChevronRight, Trophy, ShieldCheck } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface NavItem {
  name: string;
  href: string;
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
      className={`fixed w-full z-50 top-0 left-0 transition-all duration-300 ${
        isScrolled 
          ? "bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-slate-100" 
          : "bg-transparent py-4 md:py-6"
      }`}
    >
      {/* --- TOP BAR (Visible only when not scrolled) --- */}
      <div className={`hidden md:block overflow-hidden transition-all duration-300 ${isScrolled ? "h-0 opacity-0" : "h-auto opacity-100 mb-4"}`}>
        <div className="container mx-auto max-w-7xl px-6 flex justify-between items-center text-[11px] font-bold tracking-[0.15em] text-slate-500">
          <div className="flex items-center gap-6">
            <a href="tel:+919864646481" className="flex items-center hover:text-amber-500 transition-colors">
              <Phone className="w-3.5 h-3.5 text-amber-500 mr-2" />
              +91 9864646481
            </a>
            <a href="mailto:telanganasportsacademy@gmail.com" className="flex items-center hover:text-amber-500 transition-colors">
              <Mail className="w-3.5 h-3.5 text-amber-500 mr-2" />
              telanganasportsacademy@gmail.com
            </a>
          </div>
          <div className="flex items-center gap-2 text-amber-600 bg-amber-50 px-4 py-1.5 rounded-full border border-amber-100">
             <ShieldCheck className="w-3.5 h-3.5" />
             <span className="uppercase tracking-widest text-[9px]">Governing Body Certified</span>
          </div>
        </div>
      </div>

      {/* --- MAIN NAVIGATION --- */}
      <div className="container mx-auto max-w-7xl px-4 md:px-6 flex items-center justify-between">
        
        {/* Logo Section - No container/border, Direct normal logo */}
        <Link href="/" className="flex items-center gap-2 md:gap-3 group shrink-0">
          <Image
            src="/telangana-sp.jpeg"
            alt="Logo"
            width={48}
            height={48}
            className="object-contain w-9 h-9 md:w-12 md:h-12 transition-transform group-hover:scale-105"
          />
          {/* Brand Name in One Line */}
          <h1 className="text-base sm:text-lg md:text-xl font-black tracking-tighter text-slate-900 whitespace-nowrap">
            TELANGANA <span className="text-amber-500 italic">SPORTS</span> ACADEMY
          </h1>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <div key={item.name} className="relative group">
              {item.isExternal ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 text-[11px] xl:text-[12px] font-black uppercase tracking-wider flex items-center gap-1.5 transition-all text-slate-700 hover:text-amber-600"
                >
                  {item.name}
                  <ExternalLink className="w-3 h-3 opacity-40" />
                </a>
              ) : (
                <Link
                  href={item.href}
                  className="px-3 py-2 text-[11px] xl:text-[12px] font-black uppercase tracking-wider transition-all text-slate-700 hover:text-amber-600"
                >
                  {item.name}
                </Link>
              )}
              <span className="absolute bottom-0 left-3 w-0 h-0.5 bg-amber-500 transition-all group-hover:w-2/3" />
            </div>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2.5 rounded-xl transition-all bg-slate-900 text-white hover:bg-amber-500 active:scale-90"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* --- MOBILE OVERLAY --- */}
      <div
        className={`fixed inset-0 bg-white transition-all duration-500 lg:hidden flex flex-col pt-24 px-6
          ${isMobileMenuOpen 
            ? "translate-x-0 opacity-100 z-40" 
            : "translate-x-full opacity-0 z-[-1] pointer-events-none"}
        `}
      >
        <div className="flex-1 overflow-y-auto space-y-2 pb-10">
          <div className="text-amber-500 text-[10px] font-black tracking-[0.4em] uppercase mb-6 border-b border-slate-100 pb-2">Menu</div>
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-between py-4 border-b border-slate-50 text-lg font-black text-slate-900 group active:bg-slate-50 rounded-lg px-2 transition-colors"
            >
              <span className="group-active:text-amber-600 uppercase tracking-tight">
                {item.name}
              </span>
              <ChevronRight className="w-5 h-5 text-slate-300" />
            </Link>
          ))}
          
          <div className="pt-8 space-y-6">
             <div className="flex items-center justify-center gap-3 p-4 rounded-2xl bg-amber-500 text-slate-900 font-black shadow-lg shadow-amber-200 uppercase tracking-widest text-sm">
                <Trophy className="w-5 h-5" />
                Enroll Now
             </div>
             
             <div className="flex flex-col gap-4 px-2">
                <a href="tel:+919864646481" className="flex items-center text-slate-500 font-bold text-sm">
                  <Phone className="w-4 h-4 text-amber-500 mr-3" />
                  +91 9864646481
                </a>
                <a href="mailto:telanganasportsacademy@gmail.com" className="flex items-center text-slate-500 font-bold text-sm">
                  <Mail className="w-4 h-4 text-amber-500 mr-3" />
                  telanganasportsacademy@gmail.com
                </a>
             </div>
          </div>
        </div>
      </div>
    </header>
  );
}
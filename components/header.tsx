"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone, Mail, ExternalLink, ChevronRight, Trophy, Flag } from "lucide-react";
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

  // Close mobile menu when window is resized to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsMobileMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const navItems: NavItem[] = [
    { name: "Home", href: "/" },
    {
      name: "ONLINE COACHING",
      href: "https://tcsonline.telanganachessschool.com",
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
          ? "bg-white shadow-xl py-2 md:py-3 border-b-2 border-orange-500" 
          : "bg-transparent py-3 md:py-6"
      }`}
    >
      {/* --- TOP BAR (Desktop Only) --- */}
      <div className={`hidden lg:block overflow-hidden transition-all duration-300 ${isScrolled ? "h-0 opacity-0" : "h-auto opacity-100 mb-4"}`}>
        <div className="container mx-auto max-w-7xl px-6 flex justify-between items-center text-[11px] font-bold tracking-[0.15em] text-blue-900/70">
          <div className="flex items-center gap-6">
            <a href="tel:+919864646481" className="flex items-center hover:text-orange-600 transition-colors">
              <Phone className="w-3.5 h-3.5 text-orange-600 mr-2" />
              +91 9864646481
            </a>
            <a href="mailto:bharatsportsacademy@gmail.com" className="flex items-center hover:text-orange-600 transition-colors uppercase">
              <Mail className="w-3.5 h-3.5 text-orange-600 mr-2" />
              bharatsportsacademy@gmail.com
            </a>
          </div>
          <div className="flex items-center gap-2 text-white bg-blue-900 px-4 py-1.5 rounded-full">
             <Flag className="w-3 h-3 text-orange-400" />
             <span className="uppercase tracking-widest text-[9px]">National Excellence Center</span>
          </div>
        </div>
      </div>

      {/* --- MAIN NAVIGATION --- */}
      <div className="container mx-auto max-w-7xl px-4 md:px-6 flex items-center justify-between">
        
        {/* Brand Logo - Responsive scaling for one-line text */}
        <Link href="/" className="flex items-center gap-2 md:gap-3 group shrink-0 max-w-[75%] sm:max-w-none">
          <div className="relative shrink-0">
            <Image
              src="/bharat-sp.jpeg" 
              alt="Logo"
              width={48}
              height={48}
              className="object-contain w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 transition-transform group-hover:scale-110"
            />
          </div>
          {/* Fluid Typography: Text scales based on screen width to stay on one line */}
          <h1 className="text-[13px] ssm:text-sm sm:text-base md:text-xl lg:text-xl font-black tracking-tighter text-blue-950 uppercase whitespace-nowrap overflow-hidden text-ellipsis">
            BHARAT SPORTS ACADEMY
          </h1>
        </Link>

        {/* Desktop Navigation (Large Screens) */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <div key={item.name} className="relative group">
              {item.isExternal ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 xl:px-4 py-2 text-[11px] xl:text-[12px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all text-blue-900 hover:text-orange-600"
                >
                  {item.name}
                  <ExternalLink className="w-3 h-3 opacity-40" />
                </a>
              ) : (
                <Link
                  href={item.href}
                  className="px-3 xl:px-4 py-2 text-[11px] xl:text-[12px] font-bold uppercase tracking-wider transition-all text-blue-900 hover:text-orange-600"
                >
                  {item.name}
                </Link>
              )}
              <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-orange-500 transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
            </div>
          ))}
        </nav>

        {/* Mobile Toggle Button */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
          className="lg:hidden p-2 sm:p-2.5 rounded-lg transition-all bg-blue-950 text-white hover:bg-orange-600 active:scale-90 flex items-center justify-center shrink-0"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
        </button>
      </div>

      {/* --- MOBILE OVERLAY (Responsive Menu) --- */}
      <div
        className={`fixed inset-0 bg-blue-950 transition-all duration-500 lg:hidden flex flex-col z-40
          ${isMobileMenuOpen 
            ? "translate-y-0 opacity-100" 
            : "-translate-y-full opacity-0 pointer-events-none"}
        `}
      >
        <div className="flex-1 overflow-y-auto pt-24 px-6 sm:px-10 pb-12">
          <div className="text-orange-500 text-[10px] font-black tracking-[0.5em] uppercase mb-6 opacity-50 border-b border-white/10 pb-2">
            Menu
          </div>
          
          <nav className="space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between py-4 border-b border-white/5 group transition-all"
              >
                <span className="text-lg sm:text-xl font-black text-white group-active:text-orange-500 uppercase tracking-tight">
                  {item.name}
                </span>
                <ChevronRight className="w-5 h-5 text-orange-500" />
              </Link>
            ))}
          </nav>
          
          {/* Mobile Contact & Action Section */}
          <div className="mt-10 space-y-8">
             <button className="w-full flex items-center justify-center gap-3 p-4 sm:p-5 bg-orange-600 text-white font-black shadow-2xl uppercase tracking-[0.2em] text-sm">
                <Trophy className="w-5 h-5" />
                Enroll Now
             </button>
             
             <div className="flex flex-col gap-5 px-2">
                <a href="tel:+919864646481" className="flex items-center text-blue-100 font-bold text-sm">
                  <Phone className="w-4 h-4 text-orange-500 mr-4 shrink-0" />
                  +91 9864646481
                </a>
                <a href="mailto:bharatsportsacademy@gmail.com" className="flex items-center text-blue-100 font-bold text-sm break-all">
                  <Mail className="w-4 h-4 text-orange-500 mr-4 shrink-0" />
                  bharatsportsacademy@gmail.com
                </a>
             </div>
          </div>
        </div>
      </div>
    </header>
  );
}

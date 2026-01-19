"use client";

import { Button } from "@/components/ui/button";
import {
  Play,
  Users,
  Trophy,
  Sparkles,
  Video,
  Bell,
  ChevronRight,
  MessageCircle,
} from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link"; 
import Image from "next/image";

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const meetingLinks = [
    {
      href: "https://meet.google.com/vjj-cfpx-dav?pli=1",
      icon: Video,
      label: "G-MEET",
      bg: "from-blue-600 to-indigo-700",
    },
    {
      href: "https://meet.google.com/wdn-eosj-rdw",
      icon: Play,
      label: "TCA CALL",
      bg: "from-cyan-500 to-teal-600",
    },
    {
      href: "https://meet.google.com/wuk-nfie-mgx",
      icon: Play,
      label: "NARESH NAIK",
      bg: "from-orange-500 to-amber-600",
    },
    {
      href: "https://meet.google.com/atu-ziid-ojg",
      icon: Sparkles,
      label: "TCS Meeting",
      bg: "from-emerald-600 to-green-700",
    },
    {
      href: "https://meet.google.com/uux-vyxa-pgq",
      icon: Bell,
      label: "BCA Meeting",
      bg: "from-rose-500 to-pink-600",
    },
    {
      href: "https://meet.jit.si/TelanganaChessAcademy",
      icon: Bell,
      label: "START CALL",
      bg: "from-indigo-600 to-purple-700",
    },
  ];

  const carouselImages = [
    "/hero-1.jpg",
    "/hero-2.jpg",
    "/hero-3.jpg",
    "/hero-5.jpg",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [carouselImages.length]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-white md:pt-28 pt-32"
    >
      {/* --- SUBTLE BACKGROUND DECOR --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.03]" 
             style={{ backgroundImage: 'radial-gradient(#0f172a 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50/50 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-50/50 rounded-full blur-3xl" />
      </div>

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-3 bg-slate-50 px-3 py-2 rounded-full shadow-sm border border-slate-200 animate-bounce-slow">
              <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center">
                <MessageCircle className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-slate-900">+91 98 64 64 64 81</span>
              <Sparkles className="w-5 h-5 text-amber-500" />
            </div>

            {/* Buttons: Structure and Color Exactly Same */}
            <div className="flex flex-col sm:flex-row gap-2 relative z-20">
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-bold px-8 py-5 rounded-2xl shadow-xl transition-all duration-300 text-lg group backdrop-blur-md bg-white/80 w-full sm:w-auto"
              >
                <a href="https://www.telanganachessacademy.com/events" target="_blank">
                  <Trophy className="w-5 h-5 mr-2" />
                  EVENTS & TOURNAMENTS
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </a>
              </Button>

              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 text-white font-bold px-8 py-5.5 rounded-2xl shadow-2xl transition-all duration-300 text-lg group animate-pulse-glow w-full sm:w-auto"
              >
                <a href="https://svc-ui-7.netlify.app/login" target="_blank">
                  <Users className="w-5 h-5 mr-2" />
                  ONLINE COACHING
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </a>
              </Button>
            </div>

            {/* Meeting Links Grid */}
            <div className="space-y-3 relative z-30">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {meetingLinks.map((link, idx) => (
                  <a key={idx} href={link.href} target="_blank" rel="noopener noreferrer" className="block touch-manipulation">
                    <div className={`relative overflow-hidden bg-gradient-to-br ${link.bg} p-4 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 active:scale-95 cursor-pointer group`}>
                      <div className="absolute inset-0 bg-white/10 group-hover:bg-transparent transition-colors" />
                      <div className="relative flex items-center gap-2 text-white">
                        <link.icon className="w-5 h-5" />
                        <span className="font-semibold text-sm">{link.label}</span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Typography Section (Formatting Kept Exactly Same) */}
            <div className="space-y-6">
              <h1 className="text-xl sm:text-3xl lg:text-4xl font-black leading-tight tracking-tight">
                <span className="text-slate-900">Become a {" "}</span>
                <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent animate-gradient">
                  Sports Master
                </span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed max-w-xl font-medium">
                Telangana sports academy empowers you with world-class training
                from certified coaches in an elite environment.
              </p>
            </div>
          </div>

          {/* Carousel Section */}
          <div className="relative h-80 sm:h-[400px] lg:h-[550px] rounded-3xl overflow-hidden shadow-2xl border-[12px] border-slate-50">
            <div className="relative w-full h-full bg-slate-100">
              {carouselImages.map((src, idx) => (
                <div
                  key={idx}
                  className={`absolute inset-0 transition-opacity duration-1000 ${
                    currentSlide === idx ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Image
                    src={src}
                    alt="Telangana Sports Academy"
                    fill
                    className="object-cover"
                    priority={idx === 0}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      <style jsx>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        @keyframes bounce-s22 {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
          animation: bounce-s22 3s ease-in-out infinite;
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 10px 30px -5px rgba(37, 99, 235, 0.3); }
          50% { box-shadow: 0 15px 40px -5px rgba(37, 99, 235, 0.5); }
        }
        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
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
  Flag,
} from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link"; 
import Image from "next/image";

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // DATA KEPT EXACTLY THE SAME AS ORIGINAL
  const meetingLinks = [
    {
      href: "https://meet.google.com/isn-hyzm-bdk",
      icon: Video,
      label: "TCA MEETING",
      bg: "from-blue-900 to-blue-950",
    },
    {
      href: "https://meet.jit.si/TelanganaChessAcademy",
      icon: Play,
      label: "START CALL",
      bg: "from-orange-500 to-orange-600",
    },
    {
      href: "https://meet.google.com/nhx-mfzc-fsi",
      icon: Play,
      label: "G-MEET",
      bg: "from-slate-700 to-slate-900",
    },
    {
      href: "https://meet.google.com/mwk-zhcq-fts",
      icon: Sparkles,
      label: "BCA MEETING",
      bg: "from-blue-800 to-indigo-900",
    },
    {
      href: "https://meet.google.com/azx-brjh-ccv",
      icon: Bell,
      label: "HCI MEETING",
      bg: "from-orange-600 to-red-700",
    },
    {
      href: "https://meet.google.com/aoq-xcnz-mwx",
      icon: Bell,
      label: "COACH NARESH",
      bg: "from-indigo-900 to-blue-950",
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
      {/* --- UI: Bharat Sports Academy Theme --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.03]" 
             style={{ backgroundImage: 'radial-gradient(#1e3a8a 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-50/50 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-50/50 rounded-full blur-3xl" />
      </div>

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-3 bg-blue-50 px-3 py-2 rounded-full shadow-sm border border-blue-100 animate-bounce-slow">
              <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                <Flag className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-blue-950 tracking-tight">+91 98 64 64 64 81</span>
              <Sparkles className="w-5 h-5 text-orange-500" />
            </div>

            {/* Buttons: Kept exact structure, updated to Navy/Orange UI */}
            <div className="flex flex-col sm:flex-row gap-3 relative z-20">
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white font-black px-8 py-6 rounded-2xl shadow-xl transition-all duration-300 text-lg group backdrop-blur-md bg-white/80 w-full sm:w-auto"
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
                className="bg-gradient-to-r from-blue-950 via-blue-800 to-orange-600 hover:scale-105 text-white font-black px-8 py-6 rounded-2xl shadow-2xl transition-all duration-300 text-lg group animate-pulse-glow w-full sm:w-auto"
              >
                <a href="https://tcsonline.telanganachessschool.com" target="_blank">
                  <Users className="w-5 h-5 mr-2" />
                  ONLINE COACHING
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </a>
              </Button>
            </div>

            {/* Meeting Links Grid (Labels preserved exactly) */}
            <div className="space-y-3 relative z-30 pt-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {meetingLinks.map((link, idx) => (
                  <a key={idx} href={link.href} target="_blank" rel="noopener noreferrer" className="block touch-manipulation">
                    <div className={`relative overflow-hidden bg-gradient-to-br ${link.bg} p-4 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 active:scale-95 cursor-pointer group`}>
                      <div className="absolute inset-0 bg-white/10 group-hover:bg-transparent transition-colors" />
                      <div className="relative flex items-center gap-2 text-white">
                        <link.icon className="w-4 h-4" />
                        <span className="font-bold text-xs uppercase tracking-wider">{link.label}</span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Typography Section */}
            <div className="space-y-6">
              <h1 className="text-xl sm:text-xl lg:text-3xl font-black leading-tight tracking-tight uppercase">
                <span className="text-blue-950">Become a {" "}</span>
                <span className="bg-orange-600 bg-clip-text text-transparent animate-gradient">
                  Sports Master
                </span>
              </h1>
            </div>
          </div>

          {/* Carousel Section */}
          <div className="relative h-80 sm:h-[450px] lg:h-[600px] rounded-[40px] overflow-hidden shadow-2xl border-[8px] border-white ring-1 ring-slate-200">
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
                    alt="Bharat Sports Academy Training"
                    fill
                    className="object-cover"
                    priority={idx === 0}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 via-transparent to-transparent" />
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
          background-image: linear-gradient(to right, #ea580c, #1e3a8a, #ea580c);
        }
        @keyframes bounce-s22 {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-bounce-slow {
          animation: bounce-s22 3s ease-in-out infinite;
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 10px 30px -5px rgba(30, 58, 138, 0.4); }
          50% { box-shadow: 0 15px 45px -5px rgba(234, 88, 12, 0.4); }
        }
        .animate-pulse-glow {
          animation: pulse-glow 2.5s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}

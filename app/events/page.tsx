"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Trophy,
  BookOpen,
  Users,
  Star,
  Sparkles,
  Filter,
  ChevronRight,
} from "lucide-react";

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const events = [
    {
      id: 1,
      title: "24th TSA All India Tournament",
      category: "tournament",
      image: "/25-01-2026.jpg",
      registerUrl: "https://rzp.io/rzp/p4HolA5I",
    },
    {
      id: 2,
      title: "7th Global School Sports Meet",
      category: "tournament",
      image: "/01-02-2026.jpg",
      registerUrl: "https://rzp.io/rzp/fjeG1FkO",
    },
    {
      id: 3,
      title: "25th All India Open Championship",
      category: "tournament",
      image: "/15-02-2026.jpg",
      registerUrl: "https://rzp.io/rzp/KzIMjyhi",
    },
    {
      id: 4,
      title: "TSA Academy Advertisement",
      category: "TSA",
      image: "/TCA Advatisement.JPG",
      registerUrl: "https://tcaindia.org",
    },
    {
      id: 5,
      title: "TSA Academy Advertisement",
      category: "TSA",
      image: "/TCA Advatisement.JPG",
      registerUrl: "https://tcaindia.org",
    },
    {
      id: 6,
      title: "TSA Academy Advertisement",
      category: "TSA",
      image: "/TCA Advatisement.JPG",
      registerUrl: "https://tcaindia.org",
    },
  ];

  const categories = [
    { id: "all", name: "All", icon: Sparkles },
    { id: "tournament", name: "Trophy", icon: Trophy },
    { id: "TSA", name: "Academy", icon: Star },
    { id: "workshop", name: "Workshops", icon: BookOpen },
  ];

  const filteredEvents =
    selectedCategory === "all"
      ? events
      : events.filter((event) => event.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white">
      {/* --- HERO SECTION --- */}
      <section className="pt-32 pb-12 md:pt-44 md:pb-24 bg-white border-b border-slate-100 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(#d97706 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        
        <div className="container mx-auto px-4 relative z-10">
          <span className="inline-flex px-4 py-2 rounded-full bg-amber-50 border border-amber-100 text-amber-700 text-[10px] font-black uppercase tracking-[0.2em] mb-6 shadow-sm">
            Academy Calendar 2026
          </span>

          <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight mb-4 leading-none">
            Upcoming <span className="text-amber-500 italic uppercase">Events</span>
          </h1>

          <p className="text-sm md:text-xl text-slate-400 font-bold uppercase tracking-widest">
            Elite. Professional. Competitive.
          </p>
        </div>
      </section>

      {/* --- STICKY FILTER BAR --- */}
      <section className="sticky top-[64px] md:top-[72px] z-[45] bg-white/95 backdrop-blur-xl border-b border-slate-200 py-3 md:py-6">
        <div className="container mx-auto px-4 max-w-7xl flex flex-row justify-between items-center gap-4">
          <div className="flex gap-2 overflow-x-auto no-scrollbar w-full md:w-auto">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-4 py-2 md:px-6 md:py-2.5 rounded-xl text-[9px] md:text-xs font-black uppercase tracking-widest border transition-all whitespace-nowrap ${
                  selectedCategory === category.id
                    ? "bg-amber-500 text-white border-transparent shadow-lg shadow-amber-200"
                    : "bg-slate-50 border-slate-200 text-slate-500 hover:text-amber-600"
                }`}
              >
                <category.icon className="w-3 h-3 md:w-4 md:h-4" />
                {category.name}
              </button>
            ))}
          </div>

          <div className="hidden sm:flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 whitespace-nowrap">
            <Filter className="w-3.5 h-3.5 text-amber-500" />
            {filteredEvents.length} Items
          </div>
        </div>
      </section>

      {/* --- EVENTS GRID (2 IN ONE LINE ON MOBILE) --- */}
      <section className="py-8 md:py-24 px-3 md:px-6">
        <div className="container mx-auto max-w-7xl grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-10">
          {filteredEvents.map((event) => (
            <Card
              key={event.id}
              className="bg-white border border-slate-100 rounded-2xl md:rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col group"
            >
              {/* Image Section */}
              <div className="h-32 sm:h-48 md:h-72 overflow-hidden pointer-events-none bg-slate-100 relative">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  draggable={false}
                />
                <div className="absolute top-2 left-2 md:top-4 md:left-4 px-2 py-0.5 md:px-3 md:py-1 bg-white/90 backdrop-blur rounded-md md:rounded-lg shadow-sm border border-white/20">
                    <span className="text-[7px] md:text-[10px] font-black text-amber-600 uppercase tracking-widest">TSA Event</span>
                </div>
              </div>

              {/* Content Section */}
              <CardContent className="p-3 md:p-8 text-center flex flex-col flex-grow justify-between">
                <h3 className="text-[11px] md:text-xl font-black text-slate-900 mb-4 md:mb-6 tracking-tight leading-tight line-clamp-2 md:line-clamp-3">
                  {event.title}
                </h3>

                {/* Registration Button (Preserving specific logic) */}
                <div className="mt-auto">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      window.location.assign(event.registerUrl);
                    }}
                    className="inline-flex w-full h-9 md:h-14 rounded-lg md:rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black text-[8px] md:text-xs uppercase tracking-[0.15em] shadow-md active:scale-95 items-center justify-center gap-1 md:gap-2 transition-all"
                  >
                    Register <ChevronRight className="w-3 h-3 md:w-4 md:h-4" />
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-32">
            <p className="text-slate-400 font-black uppercase tracking-widest text-xs">No entries found.</p>
          </div>
        )}
      </section>

      {/* Utility CSS */}
      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}
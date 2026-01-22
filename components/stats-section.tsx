"use client";

import { useEffect, useState, useRef } from "react";
import { Trophy, Users, GraduationCap, Swords, ChartBar, Flag } from "lucide-react";

// --- Custom Hook for Counting Up Numbers ---
const useCounter = (end: number, duration: number = 2500, start: boolean = false) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration, start]);

  return count;
};

// --- Stat Card Component ---
const StatCard = ({ item, isVisible, index }: { item: any; isVisible: boolean; index: number }) => {
  const count = useCounter(parseInt(item.value), 2500, isVisible);

  return (
    <div
      className={`relative group bg-white border border-slate-100 p-5 md:p-8 overflow-hidden shadow-lg shadow-blue-900/5 rounded-2xl md:rounded-[2rem] transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Background Watermark Icon - Reduced Opacity */}
      <div className={`absolute -right-2 -bottom-2 opacity-[0.02] group-hover:opacity-[0.05] transition-all duration-700 transform group-hover:scale-110 -rotate-12 ${item.textColor}`}>
        <item.icon className="w-20 h-20 md:w-36 md:h-36" />
      </div>

      {/* Top Icon Circle - Smaller & Sharper */}
      <div className={`inline-flex p-2.5 md:p-3.5 rounded-xl mb-4 md:mb-6 bg-white shadow-sm ${item.shadowColor} border border-slate-50 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
        <item.icon className={`w-5 h-5 md:w-7 md:h-7 ${item.textColor}`} />
      </div>

      {/* Content - Reduced Font Sizes */}
      <div className="relative z-10">
        <div className="flex items-baseline gap-0.5 mb-1 md:mb-2">
          {/* Numbers scaled down from 6xl to 5xl (desktop) and 3xl to 2xl (mobile) */}
          <span className="text-2xl md:text-5xl font-black text-blue-950 tracking-tighter leading-none">
            {count}
          </span>
          <span className={`text-lg md:text-3xl font-black ${item.textColor}`}>
            {item.suffix}
          </span>
        </div>
        <h3 className="text-slate-400 font-bold uppercase tracking-[0.1em] md:tracking-[0.15em] text-[7px] md:text-[9px] leading-tight">
          {item.label}
        </h3>
      </div>

      {/* Progress Bar Accent */}
      <div className={`absolute bottom-0 left-0 w-full h-1 ${item.accentBg} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left`} />
    </div>
  );
};

export function StatsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    {
      value: "50",
      label: "Modern Sports Tools",
      suffix: "+",
      icon: Trophy,
      textColor: "text-orange-600",
      accentBg: "bg-orange-600",
      shadowColor: "shadow-orange-100",
    },
    {
      value: "500",
      label: "Elite Athletes",
      suffix: "+",
      icon: Users,
      textColor: "text-blue-900",
      accentBg: "bg-blue-900",
      shadowColor: "shadow-blue-100",
    },
    {
      value: "15",
      label: "Expert Mentors",
      suffix: "+",
      icon: GraduationCap,
      textColor: "text-orange-600",
      accentBg: "bg-orange-600",
      shadowColor: "shadow-orange-100",
    },
    {
      value: "1000",
      label: "Victories Achieved",
      suffix: "+",
      icon: Swords,
      textColor: "text-blue-900",
      accentBg: "bg-blue-900",
      shadowColor: "shadow-blue-100",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-24 relative bg-white overflow-hidden"
    >
      {/* --- National Identity Background --- */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.02]" 
             style={{ backgroundImage: 'radial-gradient(#1e3a8a 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-50/50 rounded-full blur-[100px]" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        
        {/* Header Section */}
        <div className={`text-center max-w-3xl mx-auto mb-12 md:mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-900 text-[10px] font-black uppercase tracking-[0.2em] mb-6 shadow-sm">
            <Flag className="w-3.5 h-3.5 text-orange-600" />
            <span>Academy Metrics</span>
          </div>
          
          <h2 className="text-2xl md:text-4xl font-black text-blue-950 mb-4 md:mb-6 tracking-tight leading-tight uppercase">
            Excellence in <span className="text-orange-600 italic">Numbers</span>
          </h2>
          
          <p className="text-sm md:text-lg text-slate-500 font-medium max-w-2xl mx-auto leading-relaxed px-4">
            Transforming athletic potential into national success. Here is the 
            quantifiable impact of Bharat Sports Academy.
          </p>
        </div>

        {/* Stats Grid: 2-in-one-line on mobile preserved */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-8">
          {stats.map((stat, index) => (
            <StatCard 
              key={index} 
              item={stat} 
              isVisible={isVisible} 
              index={index} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}
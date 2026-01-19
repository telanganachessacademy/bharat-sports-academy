"use client";

import { useEffect, useState, useRef } from "react";
import { Trophy, Users, GraduationCap, Swords, ChartBar } from "lucide-react";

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
      className={`relative group bg-white border border-slate-100 p-6 md:p-10 overflow-hidden shadow-lg shadow-slate-200/50 rounded-2xl md:rounded-[2.5rem] transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Background Watermark Icon */}
      <div className={`absolute -right-4 -bottom-4 opacity-[0.03] group-hover:opacity-[0.07] transition-all duration-700 transform group-hover:scale-125 -rotate-12 ${item.textColor}`}>
        <item.icon className="w-24 h-24 md:w-48 md:h-48" />
      </div>

      {/* Top Icon Circle */}
      <div className={`inline-flex p-3 md:p-4 rounded-xl md:rounded-2xl mb-4 md:mb-8 bg-white shadow-md ${item.shadowColor} border border-slate-50 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-500`}>
        <item.icon className={`w-6 h-6 md:w-8 md:h-8 ${item.textColor}`} />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-baseline gap-0.5 md:gap-1 mb-1 md:mb-3">
          <span className="text-3xl md:text-6xl font-black text-slate-900 tracking-tighter leading-none">
            {count}
          </span>
          <span className={`text-xl md:text-4xl font-black ${item.textColor}`}>
            {item.suffix}
          </span>
        </div>
        <h3 className="text-slate-400 font-black uppercase tracking-[0.1em] md:tracking-[0.2em] text-[8px] md:text-[10px] leading-tight">
          {item.label}
        </h3>
      </div>

      {/* Progress Bar Accent */}
      <div className={`absolute bottom-0 left-0 w-full h-1 md:h-1.5 ${item.accentBg} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left`} />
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
      textColor: "text-amber-500",
      accentBg: "bg-amber-500",
      shadowColor: "shadow-amber-100",
    },
    {
      value: "500",
      label: "Elite Athletes",
      suffix: "+",
      icon: Users,
      textColor: "text-orange-500", // Updated from Green to Orange-Yellow
      accentBg: "bg-orange-500",
      shadowColor: "shadow-orange-100",
    },
    {
      value: "15",
      label: "Expert Mentors",
      suffix: "+",
      icon: GraduationCap,
      textColor: "text-blue-600",
      accentBg: "bg-blue-600",
      shadowColor: "shadow-blue-100",
    },
    {
      value: "1000",
      label: "Victories Achieved",
      suffix: "+",
      icon: Swords,
      textColor: "text-rose-500",
      accentBg: "bg-rose-500",
      shadowColor: "shadow-rose-100",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-24 relative bg-white overflow-hidden"
    >
      {/* --- Background Pattern --- */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.03]" 
             style={{ backgroundImage: 'radial-gradient(#d97706 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        
        {/* Header Section */}
        <div className={`text-center max-w-3xl mx-auto mb-12 md:mb-20 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-100 text-amber-700 text-[10px] font-black uppercase tracking-[0.2em] mb-6 shadow-sm">
            <ChartBar className="w-3.5 h-3.5" />
            <span>Academy Metrics</span>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4 md:mb-6 tracking-tight leading-tight">
            Our Excellence in <span className="text-amber-500 italic">Numbers</span>
          </h2>
          
          <p className="text-sm md:text-lg text-slate-500 font-medium max-w-2xl mx-auto leading-relaxed px-4">
            Transforming athletic potential into measurable success. Here is the 
            impact Telangana Sports Academy is making.
          </p>
        </div>

        {/* Stats Grid: 2-in-one-line on mobile */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-10">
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
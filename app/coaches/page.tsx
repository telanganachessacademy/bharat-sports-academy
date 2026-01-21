"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Trophy,
  Users,
  Calendar,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  Target,
  Flag
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function CoachesPage() {
  const coaches = [
    {
      name: "Naresh Naik",
      title: "Head Coach & Founder",
      image: "/naresh.jpg",
      rating: "Pro Elite", 
      specialization: ["High-Performance Training", "Tactical Drills", "Championship Prep"],
      achievements: ["NIS Certified", "National Medalist", "Elite Sports Mentor"],
      experience: "15+ Years",
      students: "500+",
      bio: "Naresh Naik is the visionary founder of Bharat Sports Academy with over 15 years of coaching excellence. He specializes in building the physical and mental foundation for professional athletes on a national level.",
      color: "orange",
    },
    {
      name: "Aruna Tejavath",
      title: "Senior Performance Coach",
      rating: "Elite",
      image: "/coach.png",
      specialization: ["Agility Training", "Youth Development", "Conditioning"],
      achievements: ["State Level Medalist", "Certified Fitness Trainer"],
      experience: "12+ Years",
      students: "300+",
      bio: "Aruna Tejavath specializes in developing young talent and has coached multiple champions with a focus on speed, tactical sharpness, and professional discipline.",
      color: "navy",
    },
  ];

  const getThemeStyles = (color: string) => {
    switch (color) {
      case "orange":
        return {
          btn: "bg-orange-600 hover:bg-orange-700 shadow-orange-100",
          icon: "text-orange-600",
          badge: "bg-orange-50 text-orange-700 border-orange-100",
          light: "bg-orange-50"
        };
      case "navy":
        return {
          btn: "bg-blue-900 hover:bg-blue-950 shadow-blue-100",
          icon: "text-blue-900",
          badge: "bg-blue-50 text-blue-900 border-blue-100",
          light: "bg-blue-50"
        };
      default: return {};
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-orange-100">
      
      {/* --- HERO SECTION --- */}
      <section className="relative pt-40 pb-20 overflow-hidden bg-white border-b border-slate-100">
        <div className="absolute inset-0 pointer-events-none">
           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50 rounded-full blur-[100px] opacity-40" />
           <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-orange-50 rounded-full blur-[100px] opacity-40" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-900 text-[10px] font-black uppercase tracking-[0.2em] mb-6 shadow-sm">
            <Flag className="w-4 h-4 text-orange-600" />
            <span>National Training Faculty</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black mb-6 text-blue-950 tracking-tighter leading-none uppercase">
            Our Expert <span className="text-orange-600 italic">Mentors.</span>
          </h1>
          
          <p className="text-sm md:text-lg text-slate-500 font-medium max-w-2xl mx-auto leading-relaxed">
            National medalists and certified experts dedicated to shaping 
            the next generation of <span className="text-blue-950 font-bold underline decoration-orange-500/30">Bharat Sports Academy</span> champions.
          </p>
        </div>
      </section>

      {/* --- COACHES GRID --- */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 gap-12 md:gap-20">
            {coaches.map((coach, index) => {
              const styles = getThemeStyles(coach.color) as any;

              return (
                <div 
                  key={index} 
                  className="group relative bg-white rounded-3xl md:rounded-[3rem] border border-slate-100 shadow-2xl shadow-blue-900/5 overflow-hidden flex flex-col lg:flex-row hover:shadow-orange-900/10 transition-all duration-700"
                >
                  
                  {/* Image Column */}
                  <div className="relative w-full lg:w-[400px] h-80 lg:h-auto overflow-hidden p-3 md:p-6 pb-0 lg:pb-6">
                    <div className="relative h-full w-full rounded-2xl md:rounded-[2.5rem] overflow-hidden border-[6px] md:border-[8px] border-slate-50 shadow-inner">
                      <Image
                        src={coach.image}
                        alt={coach.name}
                        fill
                        className="object-cover transition-all duration-1000 grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-105"
                      />
                      <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md border border-white px-4 py-2 rounded-xl shadow-xl flex items-center gap-2">
                        <Trophy className="w-4 h-4 text-orange-600" />
                        <span className="text-[10px] font-black text-blue-950 uppercase tracking-tight">{coach.rating} Level</span>
                      </div>
                    </div>
                  </div>

                  {/* Content Column */}
                  <div className="p-6 md:p-16 flex flex-col flex-grow">
                    <div className="mb-6 md:mb-8">
                      <div className={`inline-block px-3 py-1 rounded-lg text-[9px] md:text-[10px] font-black uppercase tracking-widest mb-3 md:mb-4 border ${styles.badge}`}>
                        {coach.title}
                      </div>
                      <h3 className="text-3xl md:text-5xl font-black text-blue-950 mb-2 md:mb-4 tracking-tight group-hover:text-orange-600 transition-colors uppercase italic">
                        {coach.name}
                      </h3>
                      <p className="text-slate-500 font-medium text-sm md:text-lg leading-relaxed">
                        {coach.bio}
                      </p>
                    </div>

                    {/* Stats Dashboard (2 IN ONE LINE ON MOBILE) */}
                    <div className="grid grid-cols-2 gap-3 md:gap-4 mb-8 md:mb-10">
                      <div className="flex items-center gap-3 md:gap-4 p-4 md:p-5 rounded-2xl bg-slate-50 border border-slate-100">
                        <div className={`p-2 md:p-3 rounded-xl bg-white shadow-sm ${styles.icon}`}>
                          <Calendar className="w-4 h-4 md:w-5 md:h-5" />
                        </div>
                        <div>
                          <p className="text-[7px] md:text-[10px] uppercase text-slate-400 font-black tracking-widest">Experience</p>
                          <p className="text-sm md:text-lg font-black text-blue-950">{coach.experience}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 md:gap-4 p-4 md:p-5 rounded-2xl bg-slate-50 border border-slate-100">
                         <div className={`p-2 md:p-3 rounded-xl bg-white shadow-sm ${styles.icon}`}>
                          <Users className="w-4 h-4 md:w-5 md:h-5" />
                        </div>
                        <div>
                          <p className="text-[7px] md:text-[10px] uppercase text-slate-400 font-black tracking-widest">Athletes</p>
                          <p className="text-sm md:text-lg font-black text-blue-950">{coach.students}</p>
                        </div>
                      </div>
                    </div>

                    {/* Tags & Achievements */}
                    <div className="space-y-6 md:space-y-8">
                      <div className="flex flex-wrap gap-2">
                        {coach.specialization.map((spec, i) => (
                          <span key={i} className={`text-[8px] md:text-[10px] font-black px-3 py-1.5 md:px-4 md:py-2 rounded-lg md:rounded-xl border uppercase tracking-widest transition-all ${styles.badge}`}>
                            {spec}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-col sm:flex-row justify-between items-center pt-6 md:pt-8 border-t border-slate-50 gap-6">
                        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-x-4 gap-y-2">
                          {coach.achievements.map((ach, i) => (
                            <div key={i} className="flex items-center gap-2 text-[9px] md:text-xs font-bold text-slate-600">
                              <CheckCircle2 className={`w-3.5 h-3.5 ${styles.icon}`} />
                              {ach}
                            </div>
                          ))}
                        </div>
                        
                        <Button className={`h-12 md:h-14 px-8 rounded-xl md:rounded-2xl text-[10px] md:text-xs font-black uppercase tracking-widest text-white transition-all active:scale-95 shadow-xl ${styles.btn} flex items-center gap-2`}>
                          View Bio <ChevronRight className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- THE ACADEMY STANDARD (2 IN ONE LINE ON MOBILE) --- */}
      <section className="py-20 md:py-32 bg-white relative border-t border-slate-100 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(#ea580c 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="max-w-3xl mx-auto mb-16 md:mb-20">
            <h2 className="text-3xl md:text-5xl font-black text-blue-950 mb-4 md:mb-6 tracking-tight uppercase italic">The Academy Standard</h2>
            <p className="text-sm md:text-lg text-slate-500 font-medium">Why India's dedicated athletes choose our faculty.</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-10">
            {[
              {
                icon: ShieldCheck,
                title: "Certified Staff",
                desc: "Our coaches hold national certifications and professional athletic records.",
                color: "text-orange-600",
                bg: "bg-orange-50"
              },
              {
                icon: Target,
                title: "Elite Mentoring",
                desc: "Personalized tactical feedback for every match and trial session.",
                color: "text-blue-900",
                bg: "bg-blue-50"
              },
              {
                icon: Trophy,
                title: "Pro Exposure",
                desc: "Direct pathways to official state and national championship circuits.",
                color: "text-orange-600",
                bg: "bg-orange-50"
              },
            ].map((feature, i) => (
              <div key={i} className="bg-white border border-slate-100 p-6 md:p-10 rounded-2xl md:rounded-[2.5rem] shadow-xl shadow-blue-950/5 hover:-translate-y-2 transition-all flex flex-col items-center">
                <div className={`mb-4 md:mb-8 w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl flex items-center justify-center border border-white shadow-sm ${feature.bg}`}>
                  <feature.icon className={`w-6 h-6 md:w-8 md:h-8 ${feature.color}`} />
                </div>
                <h3 className="text-sm md:text-2xl font-black text-blue-950 mb-2 md:mb-4 tracking-tight uppercase leading-tight">{feature.title}</h3>
                <p className="hidden md:block text-slate-500 font-medium text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FINAL CTA --- */}
      <section className="py-20 md:py-24 px-4 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="relative bg-blue-950 rounded-[2.5rem] md:rounded-[4rem] p-8 md:p-24 text-center overflow-hidden shadow-2xl">
            {/* Saffron Glow Background Effect */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-[100px] -mr-48 -mt-48" />
            
            <div className="relative z-10 space-y-6 md:space-y-8">
                <h2 className="text-3xl md:text-6xl font-black text-white tracking-tighter uppercase leading-none">Train with the <span className="text-orange-600 italic">Elite.</span></h2>
                <p className="text-sm md:text-xl text-blue-200/60 max-w-2xl mx-auto font-medium">
                  Join Bharat Sports Academy. Start your professional athletic journey with an elite assessment today.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
                  <Link href="/contact" className="w-full sm:w-auto">
                    <Button className="w-full sm:w-auto h-14 md:h-16 px-10 rounded-2xl bg-orange-600 hover:bg-white hover:text-blue-950 text-white font-black uppercase tracking-widest text-xs shadow-xl transition-all">
                      Book Assessment
                    </Button>
                  </Link>
                  <Link href="/courses" className="w-full sm:w-auto">
                    <Button variant="outline" className="w-full sm:w-auto h-14 md:h-16 px-10 rounded-2xl border-white/10 bg-white/5 text-white hover:bg-white/20 font-black uppercase tracking-widest text-xs transition-all">
                      Explore Tracks
                    </Button>
                  </Link>
                </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
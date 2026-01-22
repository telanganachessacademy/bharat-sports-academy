"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Trophy,
  Star,
  Users,
  Clock,
  Target,
  Crown,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Zap,
  CalendarDays,
  UserCheck,
  ChevronRight,
  Medal,
  Flag
} from "lucide-react";
import Link from "next/link";

export default function CoursesPage() {
  const [expandedCourses, setExpandedCourses] = useState<{ [key: number]: boolean }>({});

  const toggleFeatures = (index: number) => {
    setExpandedCourses((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const courses = [
    {
      title: "Foundation Level – 1",
      level: "Beginner",
      duration: "3 Months",
      price: "₹15,000",
      students: "50+",
      rating: "4.9",
      icon: Medal,
      color: "orange",
      description: "Fundamental physical literacy and basic rules of the sport for early starters.",
      features: [
        "Coordination Basics",
        "Rules & Regulations",
        "Discipline Training",
        "Basic Drills",
        "Stamina Building",
        "Ethics in Sports",
      ],
      classSize: "10 students",
    },
    {
      title: "Foundation Level – 2",
      level: "Beginner",
      duration: "3 Months",
      price: "₹15,000",
      students: "45+",
      rating: "4.8",
      icon: Medal,
      color: "orange",
      description: "Building on basic skills with specialized movement and technique drills.",
      features: [
        "Intermediate Drills",
        "Technique Mastery",
        "Speed Development",
        "Teamwork Play",
        "Mental Focus",
        "Performance Review",
      ],
      classSize: "10 students",
    },
    {
      title: "Pro Track – Level 1",
      level: "Intermediate",
      duration: "4 Months",
      price: "₹20,000",
      students: "40+",
      rating: "4.8",
      icon: Target,
      color: "navy",
      description: "Intensive training focusing on strategy, advanced tactics, and competitive mindset.",
      features: [
        "Advanced Strategy",
        "Tactical Drills",
        "Scenario Practice",
        "Video Analysis",
        "Conditioning",
        "Match Simulations",
      ],
      classSize: "8 students",
    },
    {
      title: "Pro Track – Level 2",
      level: "Intermediate",
      duration: "4 Months",
      price: "₹20,000",
      students: "40+",
      rating: "4.8",
      icon: Target,
      color: "navy",
      description: "Mastery of position, timing, and refined athletic execution in professional environments.",
      features: [
        "Elite Positioning",
        "Timing & Reflexes",
        "Advanced Coaching",
        "Diet & Nutrition",
        "Tournament Prep",
        "Pressure Handling",
      ],
      classSize: "8 students",
    },
    {
      title: "Elite Masterclass",
      level: "Advanced",
      duration: "6 Months",
      price: "₹30,000",
      students: "25+",
      rating: "4.9",
      icon: Trophy,
      color: "indigo",
      description: "High-performance training for athletes aiming for state and national championships.",
      features: [
        "National Prep",
        "Mental Toughness",
        "Peak Performance",
        "Pro Portfolio",
        "Elite Mentoring",
        "National Circuit",
      ],
      classSize: "6 students",
    },
    {
      title: "Championship Prep",
      level: "Expert",
      duration: "6 Months",
      price: "₹30,000",
      students: "20+",
      rating: "4.9",
      icon: Crown,
      color: "indigo",
      description: "Intensive preparation for professional circuits under National certified coaches.",
      features: [
        "Psychology Prep",
        "Rigorous Practice",
        "Expert Analysis",
        "Strategy Design",
        "Circuit Training",
        "Mastery Review",
      ],
      classSize: "6 students",
    },
  ];

  const getThemeStyles = (color: string) => {
    switch (color) {
      case "orange":
        return {
          iconBg: "bg-orange-50 border-orange-100",
          iconColor: "text-orange-600",
          btn: "bg-orange-600 hover:bg-orange-700",
          text: "text-orange-700",
          light: "bg-orange-50"
        };
      case "navy":
        return {
          iconBg: "bg-blue-50 border-blue-100",
          iconColor: "text-blue-900",
          btn: "bg-blue-900 hover:bg-blue-950",
          text: "text-blue-900",
          light: "bg-blue-50"
        };
      case "indigo":
        return {
          iconBg: "bg-indigo-50 border-indigo-100",
          iconColor: "text-indigo-700",
          btn: "bg-indigo-700 hover:bg-indigo-800",
          text: "text-indigo-700",
          light: "bg-indigo-50"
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
            <CalendarDays className="w-3.5 h-3.5 text-orange-600" />
            <span>2025 National Enrollment</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-black mb-6 text-blue-950 tracking-tighter leading-none uppercase">
            Master the <span className="text-orange-600 italic">Game.</span>
          </h1>
          <p className="text-sm md:text-lg text-slate-500 font-medium max-w-2xl mx-auto leading-relaxed">
            Join the most structured sports curriculum in India. From foundational drills to national championship mastery.
          </p>
        </div>
      </section>

      {/* --- LEVEL SUMMARY (2-in-1-line mobile) --- */}
      <section className="relative z-20 -mt-10 md:-mt-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-8">
            {[
              { level: "Beginner", desc: "Foundation", color: "text-orange-600", bg: "bg-orange-50" },
              { level: "Intermediate", desc: "Tactical", color: "text-blue-900", bg: "bg-blue-50" },
              { level: "Advanced", desc: "Championship", color: "text-indigo-700", bg: "bg-indigo-50" },
            ].map((item, idx) => (
              <div 
                key={idx} 
                className={`bg-white rounded-2xl md:rounded-[2rem] shadow-xl shadow-blue-950/5 p-4 md:p-10 border-t-4 md:border-t-8 border-slate-100 flex flex-col items-center text-center transition-transform hover:-translate-y-1`}
                style={{ borderTopColor: "currentColor" }}
              >
                <div className={`w-8 h-8 md:w-14 md:h-14 rounded-lg md:rounded-2xl flex items-center justify-center font-black text-xs md:text-xl mb-3 md:mb-6 ${item.bg} ${item.color}`}>
                  0{idx + 1}
                </div>
                <h3 className="text-xs md:text-2xl font-black text-blue-950 uppercase">{item.level}</h3>
                <p className="hidden md:block text-slate-400 font-bold text-[10px] uppercase tracking-widest mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FULL COURSES CATALOG (2-in-1-line mobile) --- */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-2 lg:grid-cols-2 gap-4 md:gap-10">
            {courses.map((course, index) => {
              const styles = getThemeStyles(course.color) as any;

              return (
                <div 
                  key={index} 
                  className={`group bg-white rounded-2xl md:rounded-[2.5rem] border border-slate-100 overflow-hidden transition-all duration-500 shadow-lg shadow-blue-950/5 flex flex-col hover:shadow-2xl hover:-translate-y-1`}
                >
                  <div className="p-4 md:p-10 flex flex-col h-full">
                    <div className="flex justify-between items-start mb-4 md:mb-10">
                      <div className={`w-10 h-10 md:w-16 md:h-16 rounded-lg md:rounded-2xl flex items-center justify-center border ${styles.iconBg}`}>
                        <course.icon className={`w-5 h-5 md:w-8 md:h-8 ${styles.iconColor}`} />
                      </div>
                      <div className="text-right">
                        <span className="block text-lg md:text-4xl font-black text-blue-950 tracking-tighter">{course.price}</span>
                        <span className="text-[8px] md:text-[10px] text-slate-400 font-black uppercase tracking-widest">Fee</span>
                      </div>
                    </div>

                    <div className="mb-4 md:mb-8">
                       <span className={`inline-block px-2 py-0.5 rounded text-[8px] md:text-[10px] font-black uppercase tracking-widest mb-2 md:mb-4 ${styles.light} ${styles.text}`}>
                          {course.level}
                       </span>
                       <h3 className="text-sm md:text-3xl font-black text-blue-950 mb-2 md:mb-4 tracking-tight group-hover:text-orange-600 transition-colors leading-tight uppercase">
                          {course.title}
                       </h3>
                       <p className="hidden md:block text-slate-500 font-medium text-sm leading-relaxed border-l-4 border-slate-100 pl-6">
                          {course.description}
                       </p>
                    </div>

                    {/* Meta Stats (Simplified for mobile) */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-1 py-3 md:py-6 border-t border-b border-slate-50 mb-4 md:mb-10">
                       <div className="flex flex-col items-center">
                          <Clock className="w-3 h-3 md:w-4 md:h-4 text-slate-300 mb-1" />
                          <span className="text-[7px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest">Duration</span>
                          <span className="text-[9px] md:text-xs font-black text-blue-950 uppercase">{course.duration}</span>
                       </div>
                       <div className="hidden md:flex flex-col items-center border-x border-slate-100 px-4">
                          <Users className="w-4 h-4 text-slate-300 mb-1" />
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Batch</span>
                          <span className="text-xs font-black text-blue-950 uppercase">{course.classSize}</span>
                       </div>
                       <div className="flex flex-col items-center">
                          <Star className="w-3 h-3 md:w-4 md:h-4 text-orange-400 fill-orange-400 mb-1" />
                          <span className="text-[7px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest">Rating</span>
                          <span className="text-[9px] md:text-xs font-black text-blue-950 uppercase">{course.rating}</span>
                       </div>
                    </div>

                    {/* Syllabus Highlights */}
                    <div className="flex-grow">
                      <ul className="space-y-2 md:space-y-4">
                        {course.features.slice(0, 3).map((feature, i) => (
                          <li key={i} className="flex items-start gap-2 md:gap-3">
                            <CheckCircle2 className={`w-3 h-3 md:w-4 md:h-4 mt-0.5 shrink-0 ${styles.iconColor}`} />
                            <span className="text-[10px] md:text-[13px] font-bold text-slate-600 leading-tight">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      {expandedCourses[index] && (
                        <ul className="mt-2 space-y-2 md:space-y-4 animate-in fade-in slide-in-from-top-2">
                           {course.features.slice(3).map((feature, i) => (
                            <li key={i} className="flex items-start gap-2 md:gap-3">
                              <CheckCircle2 className={`w-3 h-3 md:w-4 md:h-4 mt-0.5 shrink-0 ${styles.iconColor}`} />
                              <span className="text-[10px] md:text-[13px] font-bold text-slate-600 leading-tight">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <button 
                        onClick={() => toggleFeatures(index)}
                        className={`mt-4 md:mt-10 flex items-center gap-1 md:gap-2 text-[8px] md:text-[10px] font-black uppercase tracking-widest ${styles.text} hover:opacity-70`}
                      >
                        {expandedCourses[index] ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                        Full Syllabus
                      </button>
                    </div>

                    <div className="mt-6 md:mt-10 pt-4 md:pt-10 border-t border-slate-50">
                      <Link href="/contact" className="w-full block">
                        <Button className={`w-full h-10 md:h-14 rounded-xl md:rounded-2xl font-black text-[9px] md:text-xs uppercase tracking-widest text-white shadow-xl ${styles.btn} active:scale-95 transition-all`}>
                          Enroll Now <ChevronRight className="hidden md:inline w-4 h-4 ml-2" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- ACADEMY ADVANTAGE (2-in-1 mobile) --- */}
      <section className="py-20 bg-white relative border-t border-slate-100">
         <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-4xl font-black text-blue-950 mb-12 md:mb-20 tracking-tight leading-none uppercase italic">The BSA Advantage</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-10">
              {[
                { icon: UserCheck, title: "National Mentorship", color: "text-orange-600", bg: "bg-orange-50" },
                { icon: Trophy, title: "Circuit Prep", color: "text-blue-900", bg: "bg-blue-50" },
                { icon: Zap, title: "Elite Drills", color: "text-indigo-700", bg: "bg-indigo-50" },
              ].map((item, i) => (
                <div key={i} className="bg-white border border-slate-100 p-6 md:p-12 rounded-2xl md:rounded-[2.5rem] shadow-xl shadow-blue-950/5 flex flex-col items-center hover:border-orange-200 transition-colors">
                  <div className={`w-10 h-10 md:w-16 md:h-16 rounded-xl flex items-center justify-center mb-4 md:mb-8 border border-white shadow-sm ${item.bg} ${item.color}`}>
                    <item.icon className="w-5 h-5 md:w-8 md:h-8" />
                  </div>
                  <h3 className="text-xs md:text-2xl font-black text-blue-950 tracking-tight uppercase">{item.title}</h3>
                </div>
              ))}
            </div>
         </div>
      </section>
    </div>
  );
}
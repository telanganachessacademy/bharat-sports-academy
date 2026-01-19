"use client";

import { Button } from "@/components/ui/button";
import { 
  BookOpen, 
  Clock, 
  Sparkles, 
  Users, 
  ArrowRight, 
  PhoneCall, 
  CheckCircle2,
  ChevronRight,
  ShieldCheck
} from "lucide-react";
import Link from "next/link";

export function DemoBookingCTA() {
  const benefits = [
    {
      icon: BookOpen,
      title: "Assessment",
      description: "Full evaluation of your current athletic level.",
      color: "text-blue-600",
      bg: "bg-blue-50",
      border: "group-hover:border-blue-200"
    },
    {
      icon: Users,
      title: "Pro Coach",
      description: "Get paired with a certified elite sports mentor.",
      color: "text-amber-600",
      bg: "bg-amber-50",
      border: "group-hover:border-amber-200"
    },
    {
      icon: Clock,
      title: "Flex Time",
      description: "Schedule sessions around your school or work.",
      color: "text-rose-600",
      bg: "bg-rose-50",
      border: "group-hover:border-rose-200"
    },
    {
      icon: Sparkles,
      title: "Roadmap",
      description: "Receive a tailored plan to reach your goals.",
      color: "text-orange-600",
      bg: "bg-orange-50",
      border: "group-hover:border-orange-200"
    },
  ];

  const steps = [
    { num: "01", title: "Book Slot", desc: "Select a time that works for you." },
    { num: "02", title: "Meet Coach", desc: "Start your 1-on-1 trial session." },
    { num: "03", title: "Get Plan", desc: "Receive your professional roadmap." },
  ];

  return (
    <section className="py-16 md:py-24 bg-white relative overflow-hidden">
      
      {/* --- Elegant Background Decor --- */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-amber-50 rounded-full blur-[120px] opacity-40" />
        <div className="absolute inset-0 opacity-[0.03]" 
             style={{ backgroundImage: 'radial-gradient(#d97706 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* --- MAIN CTA BANNER --- */}
        <div className="relative rounded-[2.5rem] md:rounded-[3rem] p-6 md:p-20 overflow-hidden border border-slate-100 bg-[#FBFDFF] shadow-2xl shadow-amber-100/30">
          
          {/* Subtle Internal Glows */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-100/30 rounded-full blur-3xl -mr-20 -mt-20" />

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
            
            {/* Left Content */}
            <div className="text-left space-y-6 md:space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-100 text-amber-700 text-[10px] font-black uppercase tracking-[0.2em] shadow-sm">
                <Sparkles className="w-3.5 h-3.5 fill-amber-500" />
                <span>Kickstart Your Career</span>
              </div>
              
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight tracking-tight">
                Experience the <br/>
                <span className="text-amber-500 italic">Academy Method</span>
              </h2>
              
              <p className="text-sm md:text-lg text-slate-500 font-medium max-w-lg leading-relaxed">
                Unlock your potential with Telangana Sports Academy. Book a complimentary 1-on-1 session with our certified sports mentors.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link href="/contact" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto bg-amber-500 hover:bg-amber-600 text-white font-black uppercase tracking-widest h-14 md:h-16 px-10 rounded-2xl text-xs shadow-xl shadow-amber-200 transition-all active:scale-95">
                    Book Free Demo <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <a href="tel:+919864646481" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto border-slate-200 bg-white text-slate-900 hover:bg-slate-50 h-14 md:h-16 px-10 rounded-2xl text-xs font-black uppercase tracking-widest shadow-sm transition-all">
                    <PhoneCall className="w-4 h-4 mr-3 text-amber-600" /> +91 9864646481
                  </Button>
                </a>
              </div>
            </div>

            {/* Right Side: Benefits Grid (2 IN ONE LINE ON MOBILE) */}
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              {benefits.map((item, idx) => (
                <div 
                  key={idx} 
                  className={`bg-white border border-slate-100 ${item.border} p-5 md:p-8 rounded-2xl md:rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-500 group hover:-translate-y-1`}
                >
                  <div className={`w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl ${item.bg} flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-500`}>
                    <item.icon className={`w-5 h-5 md:w-7 md:h-7 ${item.color}`} />
                  </div>
                  <h3 className="text-slate-900 font-black mb-1 md:mb-2 text-sm md:text-xl tracking-tight">{item.title}</h3>
                  <p className="text-slate-400 text-[10px] md:text-sm font-medium leading-tight md:leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* --- PROCESS STEPS --- */}
        <div className="mt-20 md:mt-32 relative">
          <div className="text-center mb-12 md:mb-20 space-y-3">
            <div className="flex justify-center mb-4">
               <ShieldCheck className="w-10 h-10 text-amber-500" />
            </div>
            <h3 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">How it Works</h3>
            <p className="text-slate-500 font-medium text-sm md:text-lg">Your professional journey in 3 simple steps</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 relative max-w-5xl mx-auto px-4">
            
            {/* Connecting Line (Desktop Only) */}
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-[2px] bg-slate-100 -z-10">
               <div className="h-full w-1/3 bg-amber-500 shadow-[0_0_10px_rgba(217,119,6,0.5)]" />
            </div>

            {steps.map((step, index) => (
              <div key={index} className="relative flex flex-col items-center text-center group">
                
                {/* Number Bubble */}
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl md:rounded-3xl bg-white border border-slate-100 shadow-xl flex items-center justify-center mb-6 md:mb-8 group-hover:border-amber-500 group-hover:shadow-amber-100 transition-all duration-500 relative">
                  <span className="text-2xl md:text-3xl font-black text-slate-200 group-hover:text-amber-600 transition-colors">
                    {step.num}
                  </span>
                  
                  {/* Status Indicator */}
                  <div className="absolute -bottom-2 bg-amber-600 rounded-full p-2 text-white shadow-lg scale-0 group-hover:scale-100 transition-transform duration-500">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                </div>
                
                {/* Content */}
                <h4 className="text-xl md:text-2xl font-black text-slate-900 mb-2 tracking-tight group-hover:text-amber-600 transition-colors uppercase italic">
                    {step.title}
                </h4>
                <p className="text-slate-500 font-medium text-xs md:text-sm max-w-[200px] leading-relaxed">
                    {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
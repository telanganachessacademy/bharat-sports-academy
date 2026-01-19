"use client";

import { Star, Quote, MessageCircle, ChevronRight } from "lucide-react";
import Image from "next/image";

export function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      name: "Jyothi Yadav",
      role: "Athlete Parent",
      content: "My daughter has improved tremendously. The coaches are patient and make every session engaging.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200", 
    },
    {
      id: 2,
      name: "Khilend Sahu",
      role: "Pro Athlete",
      content: "Structured curriculum and personalized attention helped me win local tournaments in months.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200", 
    },
    {
      id: 3,
      name: "Arjun Biru",
      role: "Intermediate",
      content: "The sessions are fantastic! My performance metrics increased significantly in just 6 months.",
      image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=200", 
    },
    {
      id: 4,
      name: "Dandu Ravi",
      role: "Tournament Player",
      content: "The tactical understanding elevated my game. I recently won my first regional tournament!",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200", 
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-white relative overflow-hidden">
      
      {/* --- Aesthetic White Background Decor --- */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.03]" 
             style={{ backgroundImage: 'radial-gradient(#d97706 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-amber-50 rounded-full blur-[120px] opacity-40 -translate-y-1/2" />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* --- Header Section --- */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-20 space-y-4 md:space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-100 text-amber-700 text-[10px] font-black uppercase tracking-[0.2em] shadow-sm">
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Athlete Stories</span>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-none">
            Voices of Our <br />
            <span className="text-amber-500 italic">Champions</span>
          </h2>
          
          <p className="text-sm md:text-lg text-slate-500 font-medium leading-relaxed max-w-2xl mx-auto">
            Join hundreds of satisfied athletes and parents who have transformed their potential with Telangana Sports Academy.
          </p>
        </div>

        {/* --- Testimonials Grid (2 IN ONE LINE ON MOBILE) --- */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-10 mb-16 md:mb-24">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="relative group bg-white border border-slate-100 rounded-2xl md:rounded-[2.5rem] p-4 md:p-10 shadow-xl shadow-slate-200/50 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 flex flex-col"
            >
                {/* Visual Quote Decoration */}
                <Quote className="absolute top-4 right-4 md:top-10 md:right-10 w-6 h-6 md:w-12 md:h-12 text-amber-500/10 group-hover:scale-110 transition-all" />

                <div className="relative z-10 flex flex-col h-full">
                    {/* 5-Star Rating (Hidden on mobile to save space) */}
                    <div className="hidden md:flex gap-1 mb-8">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>

                    {/* Review Content */}
                    <p className="text-slate-600 font-bold text-[10px] md:text-lg leading-snug md:leading-relaxed mb-4 md:mb-10 flex-grow italic">
                      &quot;{testimonial.content}&quot;
                    </p>

                    {/* User Profile Footer */}
                    <div className="flex items-center gap-2 md:gap-4 pt-3 md:pt-8 border-t border-slate-50">
                      <div className="relative w-8 h-8 md:w-14 md:h-14 rounded-lg md:rounded-2xl overflow-hidden border-2 border-white shadow-md group-hover:border-amber-500 transition-colors shrink-0">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-black text-slate-900 text-[9px] md:text-sm leading-none mb-1 truncate">{testimonial.name}</h4>
                        <p className="text-[7px] md:text-[10px] text-amber-600 font-black uppercase tracking-widest truncate">{testimonial.role}</p>
                      </div>
                    </div>
                </div>
            </div>
          ))}
        </div>

        {/* --- Impact Bar --- */}
        <div className="bg-slate-900 rounded-[2rem] md:rounded-[3rem] p-8 md:p-16 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2" />
          
          <div className="relative z-10 flex flex-col lg:flex-row justify-between items-center gap-10 text-center lg:text-left">
            <div className="space-y-2 md:space-y-4">
              <h3 className="text-2xl md:text-4xl font-black text-white tracking-tight">Ready to join the elite?</h3>
              <p className="text-slate-400 font-medium text-sm md:text-lg max-w-md">Start your professional training journey with us today.</p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-8 md:gap-20">
              <div className="flex flex-col items-center lg:items-start group">
                <span className="text-2xl md:text-5xl font-black text-white mb-1 group-hover:text-amber-500 transition-colors tracking-tighter">500+</span>
                <span className="text-[8px] md:text-[10px] text-slate-500 font-black uppercase tracking-[0.2em]">Active Athletes</span>
              </div>
              <div className="flex flex-col items-center lg:items-start group">
                <span className="text-2xl md:text-5xl font-black text-white mb-1 group-hover:text-amber-500 transition-colors tracking-tighter">100%</span>
                <span className="text-[8px] md:text-[10px] text-slate-500 font-black uppercase tracking-[0.2em]">Dedication</span>
              </div>
              <div className="flex flex-col items-center lg:items-start group">
                <span className="text-2xl md:text-5xl font-black text-white mb-1 group-hover:text-amber-500 transition-colors tracking-tighter">50+</span>
                <span className="text-[8px] md:text-[10px] text-slate-500 font-black uppercase tracking-[0.2em]">Coach Staff</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
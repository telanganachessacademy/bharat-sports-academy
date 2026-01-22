"use client";

import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin, Trophy, Users, Zap, ChevronRight, Flag } from "lucide-react";
import Link from "next/link";

export function EventsPreview() {
  const upcomingEvents = [
    {
      id: 1,
      title: "National Level Athletics Meet",
      day: "15",
      month: "OCT",
      year: "2025",
      time: "08:00 AM",
      location: "Main Stadium",
      type: "Championship",
      participants: "45 Slots Left",
      icon: Trophy,
      description: "Compete for the national title. Track and field events across all age categories.",
      color: "orange", 
    },
    {
      id: 2,
      title: "Elite Pro-Sports Workshop",
      day: "20",
      month: "OCT",
      year: "2025",
      time: "10:00 AM",
      location: "Training Lab A",
      type: "Workshop",
      participants: "Limited Seats",
      icon: Users,
      description: "Advanced physical conditioning and tactical strategies for competitive athletes.",
      color: "navy",
    },
    {
      id: 3,
      title: "Masterclass with Olympians",
      day: "05",
      month: "NOV",
      year: "2025",
      time: "11:00 AM",
      location: "Auditorium",
      type: "Masterclass",
      participants: "Open to All",
      icon: Zap,
      description: "Exclusive session on mental toughness and professional career pathways.",
      color: "indigo",
    },
  ];

  const getStyles = (color: string) => {
    switch (color) {
      case "orange":
        return {
          bg: "bg-orange-600",
          hoverBg: "hover:bg-orange-700",
          lightBg: "bg-orange-50",
          text: "text-orange-700",
          border: "border-orange-100",
          shadow: "shadow-orange-100",
        };
      case "navy":
        return {
          bg: "bg-blue-900",
          hoverBg: "hover:bg-blue-950",
          lightBg: "bg-blue-50",
          text: "text-blue-900",
          border: "border-blue-100",
          shadow: "shadow-blue-100",
        };
      case "indigo":
        return {
          bg: "bg-indigo-700",
          hoverBg: "hover:bg-indigo-800",
          lightBg: "bg-indigo-50",
          text: "text-indigo-700",
          border: "border-indigo-100",
          shadow: "shadow-indigo-100",
        };
      default: return { bg: "bg-blue-900", lightBg: "bg-blue-50", text: "text-blue-900", border: "border-blue-100", shadow: "" };
    }
  };

  return (
    <section className="py-16 md:py-24 bg-white relative overflow-hidden">
      
      {/* --- White Background Textures --- */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.03]" 
             style={{ backgroundImage: 'radial-gradient(#ea580c 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-50 rounded-full blur-[120px] opacity-40" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-50 rounded-full blur-[120px] opacity-30" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* --- Header Section --- */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-20 gap-6">
          <div className="text-left space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-900 text-[10px] font-black uppercase tracking-[0.2em] shadow-sm">
              <Calendar className="w-3.5 h-3.5 text-orange-600" />
              <span>Academy Schedule</span>
            </div>
            
            <h2 className="text-2xl md:text-4xl font-black text-blue-950 tracking-tight leading-none uppercase">
              Upcoming <span className="text-orange-600 italic">Championships</span>
            </h2>
            
            <p className="text-slate-500 font-medium max-w-xl text-base md:text-lg">
              Join our professional tournaments and masterclasses to claim your victory at the Bharat Sports Academy.
            </p>
          </div>
          
          <Link href="/events" className="hidden md:block">
            <Button variant="outline" className="border-slate-200 bg-white text-blue-950 hover:bg-orange-600 hover:text-white hover:border-orange-600 transition-all rounded-2xl px-8 h-14 font-black shadow-sm uppercase text-xs tracking-widest">
              View Calendar
            </Button>
          </Link>
        </div>

        {/* --- Events Grid (Responsive logic kept same) --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {upcomingEvents.map((event) => {
            const styles = getStyles(event.color);
            
            return (
              <div 
                key={event.id}
                className="group relative bg-white border border-slate-100 rounded-[2rem] md:rounded-[2.5rem] overflow-hidden hover:shadow-2xl hover:shadow-blue-900/10 transition-all duration-500 hover:-translate-y-2 flex flex-col shadow-xl shadow-slate-100/50"
              >
                {/* Visual Accent Top Bar */}
                <div className={`h-1.5 w-full ${styles.bg}`} />

                <div className="p-6 md:p-10 flex flex-col h-full">
                  
                  {/* Top Row: Date & Badge */}
                  <div className="flex justify-between items-start mb-6 md:mb-10">
                    <div className="flex flex-col items-center justify-center bg-slate-50 rounded-xl md:rounded-2xl p-3 md:p-4 border border-slate-100 min-w-[60px] md:min-w-[70px] shadow-inner group-hover:bg-white transition-colors">
                      <span className={`text-[10px] font-black uppercase tracking-widest ${styles.text}`}>{event.month}</span>
                      <span className="text-2xl md:text-3xl font-black text-blue-950">{event.day}</span>
                    </div>

                    <div className={`px-3 md:px-4 py-1.5 rounded-full text-[9px] md:text-[10px] font-black uppercase tracking-widest border ${styles.border} ${styles.lightBg} ${styles.text}`}>
                      {event.type}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="mb-6 md:mb-8 flex-grow">
                    <h3 className="text-xl md:text-2xl font-black text-blue-950 mb-3 md:mb-4 tracking-tight leading-tight group-hover:text-orange-600 transition-colors uppercase">
                      {event.title}
                    </h3>
                    <p className="text-slate-500 font-medium text-xs md:text-sm leading-relaxed line-clamp-2 md:line-clamp-3">
                      {event.description}
                    </p>
                  </div>

                  {/* Event Details Meta */}
                  <div className="space-y-3 mb-8 md:mb-10 bg-slate-50/50 p-4 md:p-5 rounded-2xl border border-dashed border-slate-200">
                    <div className="flex items-center text-[11px] md:text-xs font-bold text-slate-700">
                      <Clock className={`w-3.5 h-3.5 md:w-4 md:h-4 mr-3 ${styles.text}`} />
                      {event.time}
                    </div>
                    <div className="flex items-center text-[11px] md:text-xs font-bold text-slate-700">
                      <MapPin className={`w-3.5 h-3.5 md:w-4 md:h-4 mr-3 ${styles.text}`} />
                      {event.location}
                    </div>
                    <div className="flex items-center text-[11px] md:text-xs font-bold text-slate-700">
                      <Users className={`w-3.5 h-3.5 md:w-4 md:h-4 mr-3 ${styles.text}`} />
                      {event.participants}
                    </div>
                  </div>

                  {/* Registration Button */}
                  <Link href="/contact" className="w-full">
                    <Button className={`w-full ${styles.bg} ${styles.hoverBg} text-white font-black text-[10px] md:text-xs uppercase tracking-[0.2em] h-12 md:h-14 rounded-xl md:rounded-2xl shadow-lg ${styles.shadow} transition-all active:scale-95 flex items-center justify-center gap-2`}>
                      Register Now
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile View All Button */}
        <div className="mt-10 text-center md:hidden">
          <Link href="/events" className="w-full inline-block">
            <Button className="w-full bg-blue-950 text-white h-14 rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl">
              Full Event Calendar
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
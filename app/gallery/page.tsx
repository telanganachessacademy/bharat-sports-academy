"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Camera, Trophy, BookOpen, Grid3X3, StretchHorizontal, Medal, Flag } from "lucide-react";

const galleryCategories = [
  { id: "all", name: "All", icon: Camera, color: "bg-blue-900", text: "text-blue-900" },
  { id: "tournaments", name: "Championships", icon: Trophy, color: "bg-orange-600", text: "text-orange-600" },
  { id: "certificate", name: "Honors", icon: Medal, color: "bg-blue-600", text: "text-blue-600" },
  { id: "events", name: "Campus", icon: BookOpen, color: "bg-indigo-700", text: "text-indigo-700" },
];

const galleryImages = [
  { id: 1, src: "/gallery-1.jpg", alt: "Bharat Athletics Meet 2025", category: "tournaments", title: "National Meet", description: "Our athletes competing in the national circuit finals." },
  { id: 2, src: "/gallery-2.jpg", alt: "Training Session", category: "tournaments", title: "Elite Conditioning", description: "Advanced power drills under national coaches." },
  { id: 3, src: "/gallery-3.jpg", alt: "Academy Drills", category: "tournaments", title: "Tactical Prep", description: "Strategic sessions for upcoming professional matches." },
  { id: 4, src: "/certificate-1.jpg", alt: "Certification", category: "certificate", title: "Official Accreditation", description: "National Excellence recognition for Bharat Sports Academy." },
  { id: 5, src: "/certificate-2.jpeg", alt: "Award Ceremony", category: "certificate", title: "Excellence Award", description: "Recognition of outstanding athletic achievements." },
  { id: 6, src: "/certificate-3.jpeg", alt: "Official Arbiter", category: "certificate", title: "Faculty Honors", description: "Our certified mentors being recognized for technical mastery." },
  { id: 7, src: "/academy.jpeg", alt: "Inter-School Meet", category: "events", title: "Campus Life", description: "Dynamic atmosphere at our flagship training center." },
  { id: 8, src: "/certificate.jpg", alt: "International Master", category: "certificate", title: "Global Ranking", description: "Placing Bharat Sports Academy on the world map." }
];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"grid" | "masonry">("masonry");

  const filteredImages = selectedCategory === "all" ? galleryImages : galleryImages.filter((img) => img.category === selectedCategory);

  const openLightbox = (image: typeof galleryImages[0]) => {
    setSelectedImage(image);
    setCurrentImageIndex(filteredImages.findIndex((img) => img.id === image.id));
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = "unset";
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextIndex = (currentImageIndex + 1) % filteredImages.length;
    setCurrentImageIndex(nextIndex);
    setSelectedImage(filteredImages[nextIndex]);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    const prevIndex = (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
    setCurrentImageIndex(prevIndex);
    setSelectedImage(filteredImages[prevIndex]);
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
            <Flag className="w-3.5 h-3.5 text-orange-600" />
            <span>Official Academy Archive</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-6 text-blue-950 tracking-tighter leading-none uppercase">
            Hall of <span className="text-orange-600 italic">Champions.</span>
          </h1>
          <p className="text-sm md:text-lg text-slate-500 font-medium max-w-2xl mx-auto leading-relaxed">
            Explore the vibrant legacy of the <span className="text-blue-950 font-bold underline decoration-orange-500/30">Bharat Sports Academy</span>. Capturing moments from national trials to podium finishes.
          </p>
        </div>
      </section>

      {/* --- STICKY CONTROLS --- */}
      <section className="sticky top-[64px] md:top-[72px] z-40 bg-white/95 backdrop-blur-xl border-b border-slate-200 py-4 shadow-sm">
        <div className="container mx-auto px-4 max-w-7xl flex flex-row justify-between items-center gap-4">
          
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {galleryCategories.map(category => {
              const Icon = category.icon;
              const isSelected = selectedCategory === category.id;
              
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center gap-2 px-4 py-2 md:px-6 md:py-2.5 rounded-xl text-[10px] md:text-xs font-black uppercase tracking-widest border transition-all duration-300 ${
                    isSelected 
                      ? `${category.color} text-white border-transparent shadow-lg shadow-blue-900/10` 
                      : `bg-slate-50 border-slate-100 text-slate-400 hover:text-orange-600`
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {category.name}
                </button>
              );
            })}
          </div>

          <div className="hidden sm:flex bg-slate-50 border border-slate-200 p-1 rounded-xl items-center gap-1">
            <button onClick={() => setViewMode("grid")} className={`p-2 rounded-lg transition-all ${viewMode === "grid" ? "bg-white text-blue-900 shadow-sm" : "text-slate-400"}`}><Grid3X3 className="w-4 h-4" /></button>
            <button onClick={() => setViewMode("masonry")} className={`p-2 rounded-lg transition-all ${viewMode === "masonry" ? "bg-white text-blue-900 shadow-sm" : "text-slate-400"}`}><StretchHorizontal className="w-4 h-4" /></button>
          </div>
        </div>
      </section>

      {/* --- IMAGE GRID (2 IN ONE LINE ON MOBILE) --- */}
      <section className="py-12 px-3 md:px-6 min-h-screen">
        <div className="container mx-auto max-w-7xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory + viewMode}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={
                viewMode === "grid"
                  ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-8"
                  : "columns-2 md:columns-3 lg:columns-4 gap-3 md:gap-8 space-y-3 md:space-y-8"
              }
            >
              {filteredImages.map((image) => {
                const categoryData = galleryCategories.find(c => c.id === image.category);
                return (
                  <motion.div
                    key={image.id}
                    layoutId={`img-${image.id}`}
                    className="group relative cursor-zoom-in break-inside-avoid rounded-xl md:rounded-[2rem] overflow-hidden bg-white border border-slate-100 shadow-sm transition-all duration-500 hover:shadow-xl hover:border-orange-200"
                    onClick={() => openLightbox(image)}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-3 md:p-8 text-left">
                      <div className={`self-start mb-2 px-2 py-0.5 rounded text-[7px] md:text-[9px] font-black uppercase tracking-widest text-white ${categoryData?.color}`}>
                        {image.category}
                      </div>
                      <h3 className="text-white font-black text-xs md:text-xl leading-tight mb-1 tracking-tight uppercase">{image.title}</h3>
                      <p className="hidden md:block text-blue-200/70 text-xs font-medium line-clamp-2">{image.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* --- PRO LIGHTBOX --- */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-blue-950/98 backdrop-blur-xl"
            onClick={closeLightbox}
          >
            <div className="relative w-full h-full flex flex-col items-center justify-center p-4" onClick={(e) => e.stopPropagation()}>
              
              <motion.img
                key={selectedImage.id}
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-h-[70vh] md:max-h-[80vh] max-w-full rounded-2xl md:rounded-[2.5rem] shadow-2xl border-2 border-white/10 object-contain"
              />

              <div className="mt-6 md:mt-8 text-center px-4 max-w-lg">
                  <h3 className="text-white font-black text-xl md:text-2xl mb-2 uppercase tracking-tight">{selectedImage.title}</h3>
                  <p className="text-blue-200/60 font-medium text-xs md:text-base">{selectedImage.description}</p>
              </div>

              {/* Close Button */}
              <button onClick={closeLightbox} className="absolute top-6 right-6 p-3 md:p-4 rounded-full bg-white/5 text-white hover:bg-orange-600 border border-white/10 transition-all">
                <X className="w-5 h-5 md:w-6 md:h-6" />
              </button>
              
              {/* Nav Controls */}
              <button onClick={prevImage} className="absolute left-4 md:left-10 top-1/2 -translate-y-1/2 p-3 md:p-6 rounded-full bg-white/5 text-white hover:bg-orange-600 border border-white/10 transition-all">
                <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
              </button>

              <button onClick={nextImage} className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 p-3 md:p-6 rounded-full bg-white/5 text-white hover:bg-orange-600 border border-white/10 transition-all">
                <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
              </button>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}
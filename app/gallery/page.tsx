"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Camera, Trophy, Users, BookOpen, Grid3X3, StretchHorizontal, Download, Share2, Medal } from "lucide-react";

const galleryCategories = [
  { id: "all", name: "All", icon: Camera, color: "bg-amber-500", text: "text-amber-600" },
  { id: "tournaments", name: "Matches", icon: Trophy, color: "bg-blue-600", text: "text-blue-600" },
  { id: "certificate", name: "Awards", icon: Medal, color: "bg-rose-600", text: "text-rose-600" },
  { id: "events", name: "Academy", icon: BookOpen, color: "bg-indigo-600", text: "text-indigo-600" },
];

const galleryImages = [
  { id: 1, src: "/gallery-1.jpg", alt: "Athletics Meet 2024", category: "tournaments", title: "State Championships", description: "Our athletes competing in the regional finals." },
  { id: 2, src: "/gallery-2.jpg", alt: "Training Session", category: "tournaments", title: "Elite Training", description: "Advanced drills under professional supervision." },
  { id: 3, src: "/gallery-3.jpg", alt: "Academy Drills", category: "tournaments", title: "Practice Sessions", description: "Morning conditioning and tactical drills." },
  { id: 4, src: "/certificate-1.jpg", alt: "Certification", category: "certificate", title: "FIDE Recognition", description: "Institutional excellence certification." },
  { id: 5, src: "/certificate-2.jpeg", alt: "Award Ceremony", category: "certificate", title: "National Award", description: "Recognition of outstanding athletic performance." },
  { id: 6, src: "/certificate-3.jpeg", alt: "Official Arbiter", category: "certificate", title: "Elite Coaching", description: "Our certified coaching staff in action." },
  { id: 7, src: "/academy.jpeg", alt: "Inter-School Meet", category: "events", title: "Academy Events", description: "Schools competing for the championship title." },
  { id: 8, src: "/certificate.jpg", alt: "International Master", category: "certificate", title: "International Rank", description: "Recognition on the global sports stage." }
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
    <div className="min-h-screen bg-white font-sans selection:bg-amber-100">
      
      {/* --- HERO SECTION --- */}
      <section className="relative pt-40 pb-20 overflow-hidden bg-white border-b border-slate-100">
        <div className="absolute inset-0 pointer-events-none">
           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-50 rounded-full blur-[100px] opacity-40" />
           <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-slate-50 rounded-full blur-[100px] opacity-40" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-100 text-amber-700 text-[10px] font-black uppercase tracking-[0.2em] mb-6 shadow-sm">
            <Camera className="w-3.5 h-3.5" />
            <span>Academy Archive</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-6 text-slate-900 tracking-tighter leading-none">
            Moments of <span className="text-amber-500 italic uppercase">Victory.</span>
          </h1>
          <p className="text-sm md:text-lg text-slate-500 font-medium max-w-2xl mx-auto leading-relaxed">
            Explore the vibrant legacy of the <span className="text-slate-900 font-bold underline decoration-amber-500/30">Telangana Sports Academy</span>. From intense matches to championship ceremonies.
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
                      ? `${category.color} text-white border-transparent shadow-lg shadow-amber-200` 
                      : `bg-slate-50 border-slate-100 text-slate-400 hover:text-slate-600`
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {category.name}
                </button>
              );
            })}
          </div>

          <div className="hidden sm:flex bg-slate-50 border border-slate-200 p-1 rounded-xl items-center gap-1">
            <button onClick={() => setViewMode("grid")} className={`p-2 rounded-lg transition-all ${viewMode === "grid" ? "bg-white text-amber-600 shadow-sm" : "text-slate-400"}`}><Grid3X3 className="w-4 h-4" /></button>
            <button onClick={() => setViewMode("masonry")} className={`p-2 rounded-lg transition-all ${viewMode === "masonry" ? "bg-white text-amber-600 shadow-sm" : "text-slate-400"}`}><StretchHorizontal className="w-4 h-4" /></button>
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
                    className="group relative cursor-zoom-in break-inside-avoid rounded-xl md:rounded-[2rem] overflow-hidden bg-white border border-slate-100 shadow-sm transition-all duration-500 hover:shadow-xl"
                    onClick={() => openLightbox(image)}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    
                    {/* Hover Overlay - Simplified for mobile */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-3 md:p-8">
                      <div className={`self-start mb-2 px-2 py-0.5 rounded text-[7px] md:text-[9px] font-black uppercase tracking-widest text-white ${categoryData?.color}`}>
                        {image.category}
                      </div>
                      <h3 className="text-white font-black text-xs md:text-xl leading-tight mb-1 tracking-tight">{image.title}</h3>
                      <p className="hidden md:block text-slate-300 text-xs font-medium line-clamp-2">{image.description}</p>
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
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/98 backdrop-blur-xl"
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
                  <h3 className="text-white font-black text-xl md:text-2xl mb-2 uppercase">{selectedImage.title}</h3>
                  <p className="text-slate-400 font-medium text-xs md:text-base">{selectedImage.description}</p>
              </div>

              {/* Close Button */}
              <button onClick={closeLightbox} className="absolute top-6 right-6 p-3 md:p-4 rounded-full bg-white/5 text-white hover:bg-amber-500 border border-white/10 transition-all">
                <X className="w-5 h-5 md:w-6 md:h-6" />
              </button>
              
              {/* Nav Controls */}
              <button onClick={prevImage} className="absolute left-4 md:left-10 top-1/2 -translate-y-1/2 p-3 md:p-6 rounded-full bg-white/5 text-white hover:bg-amber-500 border border-white/10 transition-all">
                <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
              </button>

              <button onClick={nextImage} className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 p-3 md:p-6 rounded-full bg-white/5 text-white hover:bg-amber-500 border border-white/10 transition-all">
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
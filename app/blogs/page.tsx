"use client";

import { useState } from "react";
import { CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Calendar,
  Clock,
  Search,
  Eye,
  Heart,
  Share2,
  PenTool,
  Trophy,
  Flag
} from "lucide-react";
import { format } from "date-fns";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function BlogsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const blogPosts = [
    {
      id: 1,
      title: "Mastering the Track: Elite Sprinting Technique",
      content: `
# Science of the Start

![Sprinter on blocks](https://images.unsplash.com/photo-1530549387074-d56a992d5256?auto=format&fit=crop&q=80&w=1000)

To achieve peak performance, an athlete must understand the bio-mechanics of their movement. Every millisecond counts when you are on the professional circuit.

## The Power Start
The explosive push-off from the blocks determines the momentum for the entire race.
* **Focus:** Drive from the hips, not just the knees.
* **Angle:** Maintain a 45-degree body lean during the acceleration phase.

## Conditioning
Endurance is built in the off-season. Elite athletes prioritize recovery as much as training.
* **Recovery:** Sleep and nutrition are non-negotiable.
* **Warning:** Overtraining is the primary cause of career-shortening injuries.

---
### Summary
Consistency is the bridge between goals and accomplishment. At Bharat Sports Academy, we analyze every stride to ensure our athletes are always a step ahead.
      `,
      author: "Naresh Naik",
      authorRole: "Technical Director",
      authorImage: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150",
      date: "2025-09-10",
      readTime: "8 min read",
      category: "Performance",
      tags: ["Athletics", "Conditioning"],
      coverImage: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=1200",
      views: 1542,
      likes: 128
    },
  ];

  const categories = [
    { id: "all", name: "All Articles", color: "bg-blue-950" },
    { id: "Performance", name: "Performance", color: "bg-orange-600" },
    { id: "Nutrition", name: "Nutrition", color: "bg-blue-600" },
    { id: "Strategy", name: "Strategy", color: "bg-indigo-700" },
  ];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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
            <PenTool className="w-3.5 h-3.5 text-orange-600" />
            <span>Athletic Intelligence Hub</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black mb-6 text-blue-950 tracking-tighter leading-none uppercase">
            Elite <span className="text-orange-600 italic">Insights.</span>
          </h1>
          
          <p className="text-sm md:text-xl text-slate-500 font-medium max-w-2xl mx-auto leading-relaxed">
            Deep dive into conditioning, professional tactics, and championship 
            secrets curated by the <span className="text-blue-950 font-bold underline decoration-orange-500/30">Bharat Sports Academy</span>.
          </p>
        </div>
      </section>

      {/* --- SEARCH & FILTER (Sticky) --- */}
      <section className="sticky top-[64px] md:top-[72px] z-40 bg-white/95 backdrop-blur-xl border-b border-slate-200 py-4 md:py-6">
        <div className="container mx-auto px-4 max-w-7xl flex flex-col lg:flex-row gap-4 items-center justify-between">
          
          <div className="relative w-full lg:w-96 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-600 transition-colors w-4 h-4" />
            <Input
              placeholder="Search training logs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 h-12 md:h-14 bg-slate-50 border-slate-100 text-blue-950 focus:border-orange-500 rounded-2xl font-bold"
            />
          </div>

          {/* Categories */}
          <div className="grid grid-cols-2 md:flex md:flex-wrap gap-2 md:gap-3 w-full lg:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2.5 md:px-6 md:py-3 rounded-xl text-[9px] md:text-xs font-black uppercase tracking-widest transition-all border ${
                  selectedCategory === cat.id
                    ? `${cat.color} border-transparent text-white shadow-lg`
                    : "bg-white border-slate-100 text-slate-400 hover:text-orange-600"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* --- BLOG CONTENT --- */}
      <section className="py-12 md:py-20 px-4">
        <div className="max-w-5xl mx-auto space-y-12 md:space-y-16">
          {filteredPosts.map((post) => (
            <article 
              key={post.id}
              className="bg-white rounded-3xl md:rounded-[3rem] shadow-xl border border-slate-50 overflow-hidden group"
            >
              {/* Cover Image Area */}
              <div className="relative h-60 md:h-[500px] w-full overflow-hidden">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-transparent to-transparent" />
                
                <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 md:right-10 z-10 pr-6">
                  <div className="bg-orange-600 text-white px-3 py-1 rounded-md text-[8px] md:text-[10px] font-black uppercase tracking-widest mb-4 inline-block shadow-lg">
                    {post.category}
                  </div>
                  <h2 className="text-2xl md:text-5xl font-black text-white leading-tight tracking-tight mb-4 md:mb-6 uppercase">
                    {post.title}
                  </h2>
                  
                  <div className="flex flex-wrap items-center gap-4 md:gap-8 text-[10px] md:text-sm text-white/90">
                    <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                       <img src={post.authorImage} alt={post.author} className="w-6 h-6 rounded-full border border-orange-500" />
                       <span className="font-bold">{post.author}</span>
                    </div>
                    <span className="flex items-center gap-2 font-bold"><Clock className="w-4 h-4 text-orange-500" /> {post.readTime}</span>
                    <span className="flex items-center gap-2 font-bold"><Calendar className="w-4 h-4 text-orange-500" /> {format(new Date(post.date), "MMM d, yyyy")}</span>
                  </div>
                </div>
              </div>

              <CardContent className="p-6 md:p-20">
                <div className="prose prose-sm md:prose-lg max-w-none 
                  prose-headings:text-blue-950 prose-headings:font-black
                  prose-p:text-slate-600 prose-p:font-medium
                  prose-strong:text-blue-950"
                >
                  <ReactMarkdown 
                    remarkPlugins={[remarkGfm]} 
                    components={{
                      h1: ({node, ...props}) => <h1 className="text-2xl md:text-4xl font-black mt-8 mb-4 border-b-2 border-orange-100 pb-4 uppercase" {...props} />,
                      h2: ({node, ...props}) => <h2 className="text-xl md:text-3xl font-black mt-8 mb-4 flex items-center gap-2" {...props}><span className="w-1.5 h-6 bg-orange-600 rounded-full" />{props.children}</h2>,
                      p: ({node, ...props}) => <p className="mb-6 text-sm md:text-lg text-slate-600 leading-relaxed" {...props} />,
                      ul: ({node, ...props}) => <ul className="list-disc pl-6 mb-6 space-y-2 text-orange-600" {...props} />,
                      strong: ({node, ...props}) => <strong className="font-black text-blue-950 bg-orange-50 px-1 rounded" {...props} />,
                      img: ({node, ...props}) => (
                        <figure className="my-10">
                          <img className="w-full rounded-2xl md:rounded-[2.5rem] shadow-xl border-[6px] md:border-[12px] border-white" {...props} alt={props.alt || "Training Visual"} />
                        </figure>
                      ),
                    }}
                  >
                    {post.content}
                  </ReactMarkdown>
                </div>

                {/* Footer Meta */}
                <div className="mt-12 md:mt-20 pt-8 border-t border-slate-100 flex flex-col md:flex-row gap-6 items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag, i) => (
                      <span key={i} className="bg-slate-50 border border-slate-100 text-slate-400 px-4 py-1.5 rounded-lg text-[9px] md:text-[10px] font-black uppercase tracking-widest hover:bg-blue-950 hover:text-white transition-all cursor-pointer">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-6 md:gap-8 text-slate-400">
                    <button className="flex items-center gap-2 hover:text-orange-600 transition-colors"><Heart className="w-5 h-5" /> <span className="text-xs font-black">{post.likes}</span></button>
                    <button className="flex items-center gap-2 hover:text-blue-900 transition-colors"><Eye className="w-5 h-5" /> <span className="text-xs font-black">{post.views}</span></button>
                    <button className="p-2.5 bg-slate-50 rounded-lg hover:bg-blue-950 hover:text-white transition-all"><Share2 className="w-4 h-4" /></button>
                  </div>
                </div>
              </CardContent>
            </article>
          ))}
        </div>
      </section>

      {/* --- NEWSLETTER --- */}
      <section className="py-20 bg-blue-950 relative overflow-hidden">
        {/* Saffron Glow Background Effect */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-orange-600/10 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2" />
        
        <div className="container mx-auto px-4 text-center max-w-3xl relative z-10">
          <div className="w-16 h-16 bg-white/5 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-6 border border-white/10 shadow-lg">
             <Trophy className="w-8 h-8 text-orange-500" />
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4 tracking-tight uppercase">Stay Competitive</h2>
          <p className="text-sm md:text-lg text-blue-200/60 font-medium mb-10">Join 5,000+ athletes. Get weekly conditioning drills, technical breakdowns, and Bharat Sports Academy updates.</p>
          
          <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto bg-white/5 backdrop-blur-md p-2 rounded-2xl md:rounded-[2rem] border border-white/10">
            <Input 
               placeholder="Enter athlete email" 
               className="rounded-xl border-0 bg-transparent h-12 md:h-14 text-white placeholder:text-blue-300 focus-visible:ring-0 px-6 font-bold" 
            />
            <Button className="rounded-xl md:rounded-2xl bg-orange-600 hover:bg-white hover:text-blue-950 text-white h-12 md:h-14 px-10 font-black uppercase text-[10px] tracking-widest shadow-xl transition-all">Subscribe</Button>
          </div>
        </div>
      </section>

    </div>
  );
}
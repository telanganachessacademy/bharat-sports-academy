"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser"; // Make sure to run: npm install @emailjs/browser
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  MapPin,
  Phone,
  Mail,
  Send,
  CheckCircle,
  MessageSquare,
  Globe,
  ShieldCheck,
  Flag,
  Loader2
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    inquiryType: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const inquiryTypes = [
    "General Information",
    "Academy Enrollment",
    "Elite Coaching",
    "Tournament Entry",
    "Partnership",
    "Other",
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    // FIXED CREDENTIALS
    const SERVICE_ID = "service_277ip99"; 
    const TEMPLATE_ID = "template_s9g6lti";
    const PUBLIC_KEY = "TSfE8gYMWCMjb7G4h";

    // PROTECTING YOUR FIXED STRUCTURE:
    // Bundling site info and inquiry type into the message body
    const customizedMessage = `
SOURCE: Bharat Sports Academy
INQUIRY TYPE: ${formData.inquiryType}
------------------------------------------
MESSAGE:
${formData.message}
    `;

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      phone: formData.phone,
      subject: formData.subject || `Inquiry from ${formData.name}`,
      inquiry_type: formData.inquiryType,
      message: customizedMessage,
    };

    try {
      const result = await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
      if (result.status === 200) {
        setIsSubmitted(true);
        setFormData({ name: "", email: "", phone: "", subject: "", message: "", inquiryType: "" });
        setTimeout(() => setIsSubmitted(false), 5000);
      }
    } catch (error) {
      console.error("EmailJS Error:", error);
      alert("Error sending message. Please check your connection and try again.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-orange-100">
      
      {/* --- HERO HEADER --- */}
      <section className="relative pt-40 pb-20 overflow-hidden bg-white border-b border-slate-100 text-center">
        <div className="absolute inset-0 pointer-events-none">
           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50 rounded-full blur-[100px] opacity-40" />
           <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-orange-50 rounded-full blur-[100px] opacity-40" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-900 text-[10px] font-black uppercase tracking-[0.2em] mb-6 shadow-sm">
            <Flag className="w-3.5 h-3.5 text-orange-600" />
            <span>National Admissions Center</span>
          </div>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black mb-6 text-blue-950 tracking-tighter leading-none uppercase">
            Start Your <span className="text-orange-600 italic">Journey.</span>
          </h1>
          <p className="text-sm md:text-lg text-slate-500 font-medium max-w-2xl mx-auto leading-relaxed">
            Have questions about our professional training or upcoming trials? 
            The <span className="text-blue-950 font-bold underline decoration-orange-500/30">Bharat Sports Academy</span> team is ready to guide you.
          </p>
        </div>
      </section>

      {/* --- MAIN CONTACT BLOCK --- */}
      <section className="relative z-20 -mt-10 md:-mt-16 px-4 pb-20 md:pb-32">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-12 gap-0 bg-white rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl shadow-blue-900/10 border border-slate-100">
            
            {/* LEFT COLUMN: Contact Details */}
            <div className="lg:col-span-5 bg-slate-50/50 p-6 md:p-16 relative flex flex-col justify-between border-b lg:border-r lg:border-b-0 border-slate-100">
              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-black text-blue-950 mb-2 md:mb-4 tracking-tight uppercase italic text-center lg:text-left">Academy Desk</h3>
                <p className="text-slate-500 font-medium mb-8 md:mb-12 text-center lg:text-left text-xs md:text-lg">Reach our official administration office directly.</p>
                
                <div className="grid grid-cols-2 lg:grid-cols-1 gap-3 md:gap-6">
                  {/* Phone */}
                  <div className="flex flex-col lg:flex-row items-center lg:items-start gap-3 md:gap-5 p-4 md:p-6 rounded-2xl bg-white border border-slate-100 hover:border-orange-200 transition-all text-center lg:text-left shadow-sm">
                    <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600 shrink-0">
                      <Phone className="w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[8px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Hotline</p>
                      <p className="text-[10px] md:text-lg font-black text-blue-950 truncate">+91 9864646481</p>
                    </div>
                  </div>

                  {/* Mail */}
                  <div className="flex flex-col lg:flex-row items-center lg:items-start gap-3 md:gap-5 p-4 md:p-6 rounded-2xl bg-white border border-slate-100 hover:border-blue-200 transition-all text-center lg:text-left shadow-sm">
                    <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl bg-blue-50 flex items-center justify-center text-blue-900 shrink-0">
                      <Mail className="w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[8px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Email</p>
                      <p className="text-[9px] md:text-sm font-black text-blue-950 truncate break-all">bharatsportsacademy@gmail.com</p>
                    </div>
                  </div>

                  {/* HQ */}
                  <div className="col-span-2 lg:col-span-1 flex flex-col lg:flex-row items-center lg:items-start gap-3 md:gap-5 p-4 md:p-6 rounded-2xl bg-white border border-slate-100 hover:border-orange-200 transition-all text-center lg:text-left shadow-sm">
                    <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl bg-blue-950 flex items-center justify-center text-orange-500 shrink-0">
                      <MapPin className="w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <div>
                      <p className="text-[8px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">National HQ</p>
                      <p className="text-[11px] md:text-sm font-bold text-blue-950 leading-tight">Hyderabad, India</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile Buttons Grid */}
              <div className="mt-10 pt-8 border-t border-slate-100 grid grid-cols-2 gap-3">
                  <button className="h-10 md:h-14 rounded-xl bg-white border border-slate-200 text-blue-950 font-black uppercase text-[8px] md:text-[9px] tracking-widest flex items-center justify-center gap-2 hover:bg-orange-600 hover:text-white transition-all shadow-sm">
                    <Globe className="w-3.5 h-3.5" /> Portal
                  </button>
                  <button className="h-10 md:h-14 rounded-xl bg-white border border-slate-200 text-blue-950 font-black uppercase text-[8px] md:text-[9px] tracking-widest flex items-center justify-center gap-2 hover:bg-blue-950 hover:text-white transition-all shadow-sm">
                    <MessageSquare className="w-3.5 h-3.5" /> Support
                  </button>
              </div>
            </div>

            {/* RIGHT COLUMN: Contact Form */}
            <div className="lg:col-span-7 p-6 md:p-20 bg-white">
              {isSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10 animate-in fade-in zoom-in duration-500">
                  <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mb-6 border border-orange-100 shadow-xl">
                    <CheckCircle className="w-10 h-10 text-orange-600" />
                  </div>
                  <h3 className="text-3xl font-black text-blue-950 mb-2 uppercase italic">Message Sent!</h3>
                  <p className="text-slate-500 font-medium max-w-xs mx-auto text-sm">Our coaches will review your inquiry and reach out within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
                  <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                    <div className="space-y-2">
                      <Label className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest">Athlete Name</Label>
                      <Input
                        value={formData.name}
                        disabled={isSending}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        className="h-12 md:h-14 rounded-xl md:rounded-2xl bg-slate-50 border-slate-100 focus:border-orange-500 font-bold"
                        placeholder="Full Name"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest">Email Address</Label>
                      <Input
                        type="email"
                        disabled={isSending}
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        className="h-12 md:h-14 rounded-xl md:rounded-2xl bg-slate-50 border-slate-100 focus:border-orange-500 font-bold"
                        placeholder="you@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                    <div className="space-y-2">
                      <Label className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest">Mobile Number</Label>
                      <Input
                        value={formData.phone}
                        disabled={isSending}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        className="h-12 md:h-14 rounded-xl md:rounded-2xl bg-slate-50 border-slate-100 focus:border-orange-500 font-bold"
                        placeholder="+91"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest">Area of Interest</Label>
                      <Select
                        disabled={isSending}
                        value={formData.inquiryType}
                        onValueChange={(value) => handleInputChange("inquiryType", value)}
                      >
                        <SelectTrigger className="h-12 md:h-14 rounded-xl md:rounded-2xl bg-slate-50 border-slate-100 font-bold">
                          <SelectValue placeholder="Select Program" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-slate-100 font-bold text-blue-950">
                          {inquiryTypes.map((type, i) => (
                            <SelectItem key={i} value={type} className="cursor-pointer">{type}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest">How can we help?</Label>
                    <Textarea
                      disabled={isSending}
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      className="min-h-[140px] rounded-2xl md:rounded-[2rem] bg-slate-50 border-slate-100 focus:border-orange-500 p-4 md:p-6 font-medium text-slate-900 resize-none"
                      placeholder="Tell us about your sporting goals..."
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSending}
                    className="w-full bg-orange-600 hover:bg-blue-950 text-white font-black uppercase tracking-[0.2em] h-14 md:h-16 rounded-xl md:rounded-2xl shadow-xl shadow-orange-100 text-[10px] md:text-xs transition-all active:scale-95"
                  >
                    {isSending ? (
                      <><Loader2 className="mr-2 w-4 h-4 animate-spin" /> Processing...</>
                    ) : (
                      <>Send Inquiry <Send className="ml-2 w-4 h-4" /></>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* --- MAP SECTION --- */}
      <section className="px-4 pb-20">
        <div className="container mx-auto max-w-7xl">
          <div className="rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl border-[6px] md:border-[12px] border-white h-[400px] md:h-[550px] relative group grayscale hover:grayscale-0 transition-all duration-[1s]">
            <iframe
              title="Bharat Sports Academy HQ"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.8902674607427!2d78.50310917499912!3d17.322055904365462!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9992786f1711%3A0xc2a03126f2eff5c4!2s11-13-75%20Road%20No%202%2C%20Alkapuri%2C%20Kothapet%2C%20Hyderabad%2C%20Telangana%20500035!5e0!3m2!1sen!2sin!4v1694871600000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              className="w-full h-full"
            ></iframe>
            
            <div className="absolute top-4 left-4 md:top-8 md:left-8 bg-white/90 backdrop-blur-md px-4 md:px-8 py-3 md:py-5 rounded-xl md:rounded-[2rem] shadow-2xl border border-white">
              <p className="text-[8px] md:text-[10px] font-black text-orange-600 uppercase tracking-widest mb-1">Academy HQ</p>
              <p className="text-lg md:text-2xl font-black text-blue-950 uppercase">Hyderabad</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className="py-20 md:py-32 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16 md:mb-24 space-y-4">
             <div className="flex justify-center mb-6">
                <ShieldCheck className="w-12 h-12 text-blue-950" />
             </div>
             <h2 className="text-3xl md:text-5xl font-black text-blue-950 tracking-tight uppercase italic">Elite Support</h2>
             <p className="text-sm md:text-lg text-slate-500 font-medium">Quick answers for dedicated athletes.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
            {[
              { q: "What age groups are accepted?", a: "We accept athletes from age 6 to professional levels. Our coaching is tailored to specific physical milestones." },
              { q: "Do you offer free assessments?", a: "Every new athlete receives a complimentary 45-minute fitness and technical evaluation." },
              { q: "What are training hours?", a: "Batches run from 6:00 AM to 9:00 PM, allowing students to balance academics and sport." },
              { q: "Is specialized diet prep available?", a: "Yes, our elite plans include nutrition tracking and sports psychology sessions." },
            ].map((faq, i) => (
              <div key={i} className="group bg-slate-50/50 p-6 md:p-10 rounded-[2rem] md:rounded-[2.5rem] border border-slate-100 hover:bg-white hover:border-orange-200 hover:shadow-xl transition-all duration-500 shadow-sm">
                <h3 className="font-black text-blue-950 mb-2 md:mb-4 flex items-start text-lg md:text-xl tracking-tight leading-tight">
                  <span className="text-orange-600 mr-3 font-black">Q.</span> {faq.q}
                </h3>
                <p className="text-slate-500 font-medium text-[11px] md:text-base leading-relaxed pl-7 border-l-2 border-slate-100 group-hover:border-orange-100 transition-colors">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

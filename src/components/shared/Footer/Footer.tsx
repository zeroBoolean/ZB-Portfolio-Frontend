"use client";

import Link from "next/link";
import { ArrowUpRight, Github, Twitter, Linkedin, Instagram, ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function Footer() {
  const [time, setTime] = useState("");

  // Update time every second for that "Technical/Live" feel
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", timeZoneName: "short" }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-[#050505] pt-24 text-white">
      
      {/* Background Grid Texture */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>

      <div className="mx-auto max-w-7xl px-6">
        
        {/* --- TOP SECTION: CTA & Newsletter --- */}
        <div className="mb-20 grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
              Let's build something <br />
              <span className="text-slate-500">legendary together.</span>
            </h2>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 text-lg font-bold text-white underline decoration-slate-600 decoration-2 underline-offset-8 transition-all hover:decoration-white"
            >
              Start a project
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="flex flex-col justify-end lg:items-end">
            <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-2 backdrop-blur-sm transition-colors focus-within:border-white/30 hover:border-white/20">
               <form className="flex gap-2">
                 <input 
                   type="email" 
                   placeholder="Subscribe to newsletter..." 
                   className="w-full bg-transparent px-4 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none"
                 />
                 <button className="shrink-0 rounded-xl bg-white px-4 py-2 text-sm font-bold text-black transition-colors hover:bg-slate-200">
                   Join
                 </button>
               </form>
            </div>
          </div>
        </div>

        {/* --- MIDDLE SECTION: Links Grid --- */}
        <div className="mb-20 grid grid-cols-2 gap-10 md:grid-cols-4 lg:gap-20">
          
          {/* Column 1: SITEMAP */}
          <div className="flex flex-col gap-4">
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-slate-500">Sitemap</h4>
            <FooterLink href="/">Home</FooterLink>
            <FooterLink href="/services">Services</FooterLink>
            <FooterLink href="/work">Work</FooterLink>
            <FooterLink href="/about">Agency</FooterLink>
          </div>

          {/* Column 2: SOCIALS */}
          <div className="flex flex-col gap-4">
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-slate-500">Socials</h4>
            <FooterLink href="#">LinkedIn</FooterLink>
            <FooterLink href="#">Twitter / X</FooterLink>
            <FooterLink href="#">Instagram</FooterLink>
            <FooterLink href="#">GitHub</FooterLink>
          </div>

          {/* Column 3: LEGAL */}
          <div className="flex flex-col gap-4">
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-slate-500">Legal</h4>
            <FooterLink href="/privacy">Privacy Policy</FooterLink>
            <FooterLink href="/terms">Terms of Service</FooterLink>
            <FooterLink href="/cookies">Cookie Settings</FooterLink>
          </div>

          {/* Column 4: INFO (Time & Location) */}
          <div className="flex flex-col gap-4">
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-slate-500">Local Time</h4>
            <div className="flex items-center gap-2">
               <div className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
               <span className="font-mono text-sm text-slate-300">{time || "Loading..."}</span>
            </div>
            <div className="mt-4 text-sm text-slate-400">
              <p>Dhaka, Bangladesh</p>
              <p>support@agency.com</p>
            </div>
          </div>

        </div>

        {/* --- BOTTOM SECTION: Massive Text --- */}
        <div className="relative border-t border-white/10 pt-8">
           <div className="flex items-center justify-between pb-8">
              <p className="text-xs text-slate-500">© 2025 AGENCY INC.</p>
              
              <button 
                onClick={scrollToTop}
                className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all hover:bg-white hover:text-black"
              >
                <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-1" />
              </button>
           </div>

           {/* THE GIANT TEXT */}
           <h1 className="select-none text-center text-[12vw] font-black leading-[0.8] tracking-tighter text-white opacity-100 mix-blend-overlay">
              AGENCY
           </h1>
        </div>
      </div>
    </footer>
  );
}

// --- Helper Component for Links ---
function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group flex w-fit items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-white">
      <span className="relative overflow-hidden">
        {/* Simple text with a sliding underline effect on hover */}
        {children}
        <span className="absolute bottom-0 left-0 h-px w-full -translate-x-full bg-white transition-transform duration-300 group-hover:translate-x-0"></span>
      </span>
    </Link>
  );
}
"use client";

import Link from "next/link";
import { ArrowRight, Command, Terminal, Zap, CheckCircle2 } from "lucide-react";

export default function HeroPerspective() {
  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-[#050505] pt-24">
      
      {/* --- 1. The Moving Grid Floor --- */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div 
          className="absolute inset-0 h-[200%] w-full animate-grid-flow"
          style={{
            backgroundSize: "50px 50px",
            backgroundImage:
              "linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)",
            transform: "perspective(500px) rotateX(60deg) translateY(-100px) translateZ(-200px)",
            transformOrigin: "top center",
          }}
        />
        {/* Fade out the grid at the top so text is readable */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/80 to-transparent" />
      </div>

      {/* --- 2. The Ambient Glow (Spotlight) --- */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[1000px] -translate-x-1/2 -translate-y-1/2 rounded-[100%] bg-indigo-500/20 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">
        
        {/* Badge */}
        <div className="mb-8 inline-flex animate-fade-in-up items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-indigo-300 backdrop-blur-md opacity-0" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
          <span className="flex h-2 w-2 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500"></span>
          </span>
          Shipping v2.0
        </div>

        {/* Headline */}
        <h1 className="animate-fade-in-up text-5xl font-bold tracking-tight text-white opacity-0 md:text-7xl lg:text-8xl" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
          Software that feels <br />
          <span className="bg-gradient-to-b from-white via-white to-white/40 bg-clip-text text-transparent">
            like magic.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl animate-fade-in-up text-lg text-slate-400 opacity-0 md:text-xl" style={{ animationDelay: '0.3s', animationFillMode: 'forwards' }}>
          We are the special forces for your product roadmap. We design, build, and ship pixel-perfect applications at startup speed.
        </p>

        {/* Action Bar */}
        <div className="mt-10 flex animate-fade-in-up flex-col items-center justify-center gap-4 opacity-0 sm:flex-row" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
          <Link
            href="/contact"
            className="group relative inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-8 text-sm font-bold text-black transition-all hover:bg-slate-200"
          >
            Start Building
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 blur-lg transition-opacity group-hover:opacity-50" />
          </Link>
          
          <div className="flex items-center gap-6 px-6 text-sm font-medium text-slate-500">
             <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> scalable</span>
             <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> secure</span>
          </div>
        </div>
      </div>

      {/* --- 3. The 3D Tilted Dashboard (The Hero Visual) --- */}
      <div className="relative z-10 mt-20 perspective-[2000px]">
        <div 
          className="mx-auto max-w-6xl animate-tilt-up overflow-hidden rounded-t-3xl border border-white/10 bg-[#0a0a0a] shadow-2xl"
          style={{
            transform: "rotateX(20deg) scale(0.9)",
            boxShadow: "0 -20px 80px -20px rgba(79, 70, 229, 0.3)" // Indigo glow under the card
          }}
        >
          {/* Mock Browser Header */}
          <div className="flex items-center gap-4 border-b border-white/10 bg-white/5 px-6 py-4">
            <div className="flex gap-2">
              <div className="h-3 w-3 rounded-full bg-red-500/20"></div>
              <div className="h-3 w-3 rounded-full bg-yellow-500/20"></div>
              <div className="h-3 w-3 rounded-full bg-green-500/20"></div>
            </div>
            <div className="flex flex-1 justify-center">
              <div className="flex items-center gap-2 rounded-md bg-black/50 px-3 py-1 text-xs text-slate-500 font-mono border border-white/5">
                <Command className="h-3 w-3" />
                agency-os / dashboard
              </div>
            </div>
            <div className="w-16"></div> {/* Spacer */}
          </div>

          {/* Mock Dashboard Content */}
          <div className="grid grid-cols-12 gap-0 border-t border-white/5">
            
            {/* Sidebar */}
            <div className="col-span-2 hidden border-r border-white/10 bg-black/40 p-4 md:block h-[500px]">
               <div className="space-y-4">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="h-2 w-full rounded-full bg-white/5"></div>
                  ))}
               </div>
            </div>

            {/* Main Content Area */}
            <div className="col-span-12 md:col-span-10 relative bg-[#0C0C0C]">
              
              {/* Abstract Code/Data Visualization */}
              <div className="absolute inset-0 p-8">
                 <div className="flex items-center justify-between mb-8">
                    <div className="h-8 w-32 rounded-lg bg-white/10"></div>
                    <div className="h-8 w-8 rounded-full bg-indigo-500"></div>
                 </div>

                 {/* The "Graph" */}
                 <div className="relative h-64 w-full rounded-2xl border border-white/5 bg-gradient-to-b from-indigo-500/10 to-transparent p-6">
                    <div className="absolute bottom-0 left-0 right-0 h-px bg-indigo-500/50"></div>
                    {/* CSS Wave */}
                    <svg className="absolute bottom-0 left-0 right-0 h-32 w-full text-indigo-500" viewBox="0 0 100 20" preserveAspectRatio="none">
                       <path d="M0 20 Q 20 5 40 15 T 80 10 T 100 18 V 20 H 0 Z" fill="url(#gradient)" opacity="0.4" />
                       <path d="M0 20 Q 20 10 40 18 T 80 5 T 100 15 V 20 H 0 Z" fill="url(#gradient)" opacity="0.6" />
                       <defs>
                          <linearGradient id="gradient" x1="0" x2="0" y1="0" y2="1">
                             <stop offset="0%" stopColor="currentColor" stopOpacity="0.5" />
                             <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                          </linearGradient>
                       </defs>
                    </svg>
                 </div>

                 <div className="mt-8 grid grid-cols-3 gap-6">
                    <div className="h-32 rounded-2xl border border-white/5 bg-white/5 p-4">
                       <Terminal className="mb-2 h-5 w-5 text-slate-500"/>
                       <div className="space-y-2 mt-4">
                         <div className="h-2 w-12 bg-emerald-500/50 rounded"></div>
                         <div className="h-2 w-20 bg-white/10 rounded"></div>
                       </div>
                    </div>
                    <div className="h-32 rounded-2xl border border-white/5 bg-white/5 p-4">
                       <Zap className="mb-2 h-5 w-5 text-slate-500"/>
                       <div className="space-y-2 mt-4">
                         <div className="h-2 w-12 bg-blue-500/50 rounded"></div>
                         <div className="h-2 w-16 bg-white/10 rounded"></div>
                       </div>
                    </div>
                    <div className="h-32 rounded-2xl border border-white/5 bg-white/5"></div>
                 </div>
              </div>

              {/* Glass Reflection Overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none"></div>
            </div>
          </div>
        </div>
      </div>

      {/* --- Animation Keyframes --- */}
      <style jsx>{`
        @keyframes grid-flow {
          0% { background-position: 0 0; }
          100% { background-position: 0 50px; }
        }
        .animate-grid-flow {
          animation: grid-flow 2s linear infinite;
        }
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          /* Animation applied inline for stagger */
        }
        @keyframes tilt-up {
          0% { transform: rotateX(20deg) scale(0.8) translateY(100px); opacity: 0; }
          100% { transform: rotateX(20deg) scale(0.9) translateY(0); opacity: 1; }
        }
        .animate-tilt-up {
          animation: tilt-up 1s ease-out forwards;
          animation-delay: 0.5s;
          opacity: 0; /* Start hidden */
        }
      `}</style>

    </section>
  );
}
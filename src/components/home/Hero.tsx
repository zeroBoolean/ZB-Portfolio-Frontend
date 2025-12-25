"use client";

import Link from "next/link";
import { ArrowRight, Play, Layers, Code2, Cpu } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white dark:bg-[#050505]">
      {/* --- Background Noise Texture --- */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-40 mix-blend-overlay">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.1'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* --- Background Gradient Blobs --- */}
      <div className="absolute -left-[10%] -top-[10%] h-[500px] w-[500px] rounded-full bg-indigo-500/20 blur-[120px] dark:bg-indigo-500/10" />
      <div className="absolute -right-[10%] bottom-[10%] h-[500px] w-[500px] rounded-full bg-fuchsia-500/20 blur-[120px] dark:bg-fuchsia-500/10" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid min-h-[90vh] grid-cols-1 items-center gap-12 py-20 lg:grid-cols-2 lg:gap-0">
          
          {/* --- LEFT COLUMN: Copy & CTAs --- */}
          <div className="flex flex-col justify-center">
            {/* Pill Badge */}
            <div className="mb-6 flex items-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-indigo-600"></span>
                </span>
                Agency of the Future
              </span>
            </div>

            <h1 className="text-5xl font-black leading-[1.1] tracking-tight text-slate-900 md:text-7xl dark:text-white">
              We build digital <br />
              products that <br />
              <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                define categories.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              From disruptive startups to Fortune 500s, we architect engineering-led solutions that blend stunning design with scalable technology.
            </p>

            {/* CTAs */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="group relative inline-flex h-14 items-center justify-center gap-2 overflow-hidden rounded-full bg-slate-900 px-8 text-base font-bold text-white transition-all hover:bg-slate-800 dark:bg-white dark:text-black dark:hover:bg-slate-200"
              >
                Start your project
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/work"
                className="group inline-flex h-14 items-center justify-center gap-2 rounded-full border-2 border-slate-200 bg-transparent px-8 text-base font-bold text-slate-900 transition-all hover:border-slate-900 dark:border-white/10 dark:text-white dark:hover:border-white"
              >
                <Play className="h-4 w-4 fill-current" />
                View Showreel
              </Link>
            </div>

            {/* Mini Social Proof */}
            <div className="mt-12 flex items-center gap-4 text-sm text-slate-500 dark:text-slate-500">
               <div className="flex -space-x-3">
                 {[1,2,3].map(i => (
                   <div key={i} className="h-10 w-10 rounded-full border-2 border-white bg-slate-200 dark:border-[#050505] dark:bg-slate-800"></div>
                 ))}
               </div>
               <p><span className="font-bold text-slate-900 dark:text-white">100+</span> products shipped for world-class teams.</p>
            </div>
          </div>

          {/* --- RIGHT COLUMN: Abstract Visual Interface --- */}
          {/* This is a CSS-only abstract representation of "building blocks" */}
          <div className="relative hidden h-full w-full items-center justify-center lg:flex">
            <div className="relative h-[600px] w-[600px]">
              
              {/* The Main Floating Stack Container */}
              <div className="absolute left-1/2 top-1/2 h-[400px] w-[300px] -translate-x-1/2 -translate-y-1/2 rotate-[-10deg] animate-float-slow space-y-4 p-6">
                
                {/* Glass Card 1 (Top) */}
                <div className="relative h-32 w-full overflow-hidden rounded-3xl border border-white/40 bg-white/20 p-6 backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
                   <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500 text-white">
                         <Code2 className="h-6 w-6" />
                      </div>
                      <div>
                         <div className="h-3 w-24 rounded-full bg-indigo-200/50 dark:bg-white/20"></div>
                         <div className="mt-2 h-2 w-16 rounded-full bg-indigo-100/50 dark:bg-white/10"></div>
                      </div>
                   </div>
                   {/* Decorative scanline */}
                   <div className="absolute top-0 h-[2px] w-full animate-scan bg-gradient-to-r from-transparent via-indigo-400 to-transparent opacity-50"></div>
                </div>

                 {/* Glass Card 2 (Middle - Wider) */}
                 <div className="relative -left-12 h-40 w-[120%] overflow-hidden rounded-[2rem] border border-white/40 bg-white/30 p-6 backdrop-blur-2xl dark:border-white/10 dark:bg-white/10">
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-fuchsia-500 text-white">
                         <Cpu className="h-6 w-6" />
                      </div>
                      <div className="flex gap-2">
                         <div className="h-3 w-3 rounded-full bg-red-400"></div>
                         <div className="h-3 w-3 rounded-full bg-yellow-400"></div>
                         <div className="h-3 w-3 rounded-full bg-green-400"></div>
                      </div>
                   </div>
                   <div className="mt-6 space-y-3">
                      <div className="h-3 w-full rounded-full bg-fuchsia-200/50 dark:bg-white/20"></div>
                      <div className="h-3 w-3/4 rounded-full bg-fuchsia-100/50 dark:bg-white/10"></div>
                   </div>
                 </div>

                 {/* Glass Card 3 (Bottom) */}
                 <div className="relative h-32 w-full overflow-hidden rounded-3xl border border-white/40 bg-white/20 p-6 backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-500 text-white">
                         <Layers className="h-6 w-6" />
                      </div>
                      <div>
                         <div className="h-3 w-20 rounded-full bg-pink-200/50 dark:bg-white/20"></div>
                      </div>
                   </div>
                </div>

              </div>
              
              {/* Orbiting elements */}
              <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 animate-spin-slow rounded-full border border-dashed border-indigo-300/30 dark:border-white/10"></div>
               <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 animate-reverse-spin-slow rounded-full border border-dashed border-fuchsia-300/30 dark:border-white/10"></div>

            </div>
          </div>

        </div>
      </div>
      
      {/* Custom animations for this section */}
      <style jsx>{`
        @keyframes float-slow {
          0%, 100% { transform: translate(-50%, -50%) rotate(-10deg) translateY(0px); }
          50% { transform: translate(-50%, -50%) rotate(-10deg) translateY(-20px); }
        }
        .animate-float-slow {
          animation: float-slow 6s ease-in-out infinite;
        }
         @keyframes scan {
          0% { top: 0%; opacity: 0; }
          50% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        .animate-scan {
          animation: scan 3s linear infinite;
        }
         @keyframes spin-slow {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
         @keyframes reverse-spin-slow {
          from { transform: translate(-50%, -50%) rotate(360deg); }
          to { transform: translate(-50%, -50%) rotate(0deg); }
        }
        .animate-reverse-spin-slow {
          animation: reverse-spin-slow 15s linear infinite;
        }
      `}</style>
    </section>
  );
}
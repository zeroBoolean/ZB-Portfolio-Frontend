"use client";

import { ArrowUpRight, Code, Globe, Play, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function HeroMosaic() {
  return (
    <section className="relative min-h-screen w-full bg-slate-50 px-4 py-24 dark:bg-[#050505] md:px-8 lg:py-32">
      {/* Background Grid Lines for Technical Feel */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      ></div>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-4 md:grid-cols-12 md:grid-rows-2 lg:gap-6">
        {/* --- TILE 1: The Main Headline (Spans 8 cols) --- */}
        <div className="flex flex-col justify-between rounded-[2.5rem] bg-white p-8 shadow-sm ring-1 ring-slate-900/5 md:col-span-12 md:p-12 lg:col-span-8 lg:row-span-2 dark:bg-[#0a0a0a] dark:ring-white/10">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-bold uppercase tracking-widest text-indigo-600 dark:border-indigo-900/30 dark:bg-indigo-900/10 dark:text-indigo-400">
              <Sparkles className="h-3 w-3" />
              Digital Product Agency
            </div>
            <h1 className="text-5xl font-black leading-[0.95] tracking-tight text-slate-900 md:text-7xl lg:text-8xl dark:text-white">
              We engineer <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
                digital dominance.
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-xl font-medium leading-relaxed text-slate-500 dark:text-slate-400">
              Stop building average. We combine elite design with full-stack
              engineering to ship products that capture markets.
            </p>
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="group relative inline-flex h-14 items-center justify-center gap-2 overflow-hidden rounded-full bg-slate-900 px-10 text-lg font-bold text-white transition-all hover:scale-105 hover:bg-indigo-600 dark:bg-white dark:text-black"
            >
              Start Project
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>
            <div className="flex items-center gap-4 px-4">
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-10 w-10 rounded-full border-2 border-white bg-slate-200 dark:border-black dark:bg-slate-800"
                  />
                ))}
              </div>
              <div className="text-sm font-bold text-slate-600 dark:text-slate-400">
                Trusted by 50+ founders
              </div>
            </div>
          </div>
        </div>

        {/* --- TILE 2: Visual Loop / Showreel (Top Right) --- */}
        <div className="group relative overflow-hidden rounded-[2.5rem] bg-black md:col-span-6 lg:col-span-4 lg:row-span-1">
          {/* Placeholder for Video/Image */}
          <div className="absolute inset-0 opacity-60 transition-opacity group-hover:opacity-40">
            <Image
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop"
              alt="Abstract 3D Art"
              fill
              className="object-cover"
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

          <div className="relative z-10 flex h-full flex-col justify-end p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-mono text-xs text-white/70">LATEST WORK</p>
                <p className="text-lg font-bold text-white">
                  Fintech Dashboard
                </p>
              </div>
              <button className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-black transition-transform group-hover:scale-110">
                <Play className="h-5 w-5 fill-current" />
              </button>
            </div>
          </div>
        </div>

        {/* --- TILE 3: The "Availability" Status (Bottom Right - Left Half) --- */}
        <div className="flex flex-col justify-between rounded-[2.5rem] bg-emerald-500 p-8 text-white shadow-lg transition-transform hover:-translate-y-1 md:col-span-6 lg:col-span-2 lg:row-span-1">
          <div className="flex items-start justify-between">
            <Globe className="h-8 w-8 text-emerald-100" />
            <div className="flex h-3 w-3">
              <span className="absolute inline-flex h-3 w-3 animate-ping rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex h-3 w-3 rounded-full bg-white"></span>
            </div>
          </div>
          <div>
            <p className="font-mono text-xs text-emerald-100 opacity-80">
              STATUS
            </p>
            <p className="text-2xl font-black tracking-tight">
              Accepting <br />
              Projects
            </p>
          </div>
        </div>

        {/* --- TILE 4: The "Technical" Credibility (Bottom Right - Right Half) --- */}
        <div className="relative flex flex-col justify-between overflow-hidden rounded-[2.5rem] bg-slate-900 p-8 text-white md:col-span-6 lg:col-span-2 lg:row-span-1 dark:bg-[#111]">
          {/* Decorative Code Background */}
          <div className="absolute -right-4 top-4 opacity-20">
            <Code className="h-24 w-24" />
          </div>

          <div className="relative z-10">
            <div className="mb-2 font-mono text-xs text-slate-400">STACK</div>
            <div className="space-y-1 font-mono text-sm font-bold text-indigo-400">
              <p>&gt; Next.js 14</p>
              <p>&gt; TypeScript</p>
              <p>&gt; Tailwind</p>
              <p className="animate-pulse">&gt; _</p>
            </div>
          </div>

          <div className="relative z-10 mt-4">
            <p className="text-xs text-slate-400">Code Quality</p>
            <p className="text-xl font-bold">100%</p>
          </div>
        </div>
      </div>

      {/* Optional: Marquee at the very bottom of the viewport (Absolute) */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden border-t border-slate-200 bg-white/50 py-4 backdrop-blur-sm dark:border-white/5 dark:bg-[#050505]/50">
        <div className="flex animate-marquee gap-12 whitespace-nowrap text-sm font-bold uppercase tracking-widest text-slate-400">
          <span>Strategy</span>
          <span>•</span>
          <span>Design</span>
          <span>•</span>
          <span>Development</span>
          <span>•</span>
          <span>Scale</span>
          <span>•</span>
          <span>Strategy</span>
          <span>•</span>
          <span>Design</span>
          <span>•</span>
          <span>Development</span>
          <span>•</span>
          <span>Scale</span>
          {/* Repeat for seamless loop */}
          <span>•</span>
          <span>Strategy</span>
          <span>•</span>
          <span>Design</span>
          <span>•</span>
          <span>Development</span>
          <span>•</span>
          <span>Scale</span>
        </div>
      </div>

      <style jsx>{`
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}

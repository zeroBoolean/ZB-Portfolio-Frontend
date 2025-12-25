"use client";

import Link from "next/link";
import { ArrowRight, Crosshair, Globe, Cpu, Wifi } from "lucide-react";

export default function HeroBlueprint() {
  return (
    <section className="relative min-h-screen w-full bg-slate-50 pt-20 dark:bg-[#050505]">
      {/* --- The Scanner Animation (Vertical Line) --- */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="h-[2px] w-full animate-scan-down bg-emerald-500/50 shadow-[0_0_20px_rgba(16,185,129,0.5)]"></div>
      </div>

      <div className="relative z-10 mx-auto flex min-h-[85vh] max-w-7xl flex-col border-x border-slate-300 dark:border-white/10">
        {/* --- ROW 1: Meta Header --- */}
        <div className="grid grid-cols-12 border-b border-slate-300 dark:border-white/10">
          {/* Cell: Location/Status */}
          <div className="col-span-6 flex items-center gap-3 border-r border-slate-300 p-4 sm:col-span-3 dark:border-white/10">
            <div className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </div>
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-slate-500">
              System Online
            </span>
          </div>

          {/* Cell: Coordinates (Decoration) */}
          <div className="col-span-6 hidden items-center justify-center border-r border-slate-300 p-4 sm:flex sm:col-span-6 dark:border-white/10">
            <div className="flex w-full items-center justify-between gap-4 px-4 font-mono text-[10px] text-slate-400 opacity-50">
              <span>34.0522° N</span>
              <div className="h-px flex-1 bg-slate-300 dark:bg-white/10"></div>
              <span>118.2437° W</span>
            </div>
          </div>

          {/* Cell: Weather/Time */}
          <div className="col-span-6 flex items-center justify-end p-4 sm:col-span-3">
            <span className="font-mono text-xs font-bold text-slate-900 dark:text-white">
              EST 14:02:45
            </span>
          </div>
        </div>

        {/* --- ROW 2: The Main Content Area --- */}
        <div className="grid flex-1 grid-cols-12">
          {/* LEFT COLUMN: Sidebar Decor (Hidden on mobile) */}
          <div className="col-span-1 hidden flex-col items-center justify-between border-r border-slate-300 py-8 md:flex dark:border-white/10">
            <div
              className="rotate-180 text-[10px] font-bold uppercase tracking-widest text-slate-400"
              style={{ writingMode: "vertical-rl" }}
            >
              Agency Protocol v2.4
            </div>
            <div className="h-24 w-px bg-gradient-to-b from-transparent via-slate-400 to-transparent"></div>
            <div
              className="text-[10px] font-bold uppercase tracking-widest text-slate-400"
              style={{ writingMode: "vertical-rl" }}
            >
              Scroll for Data
            </div>
          </div>

          {/* CENTER COLUMN: The Hero Text */}
          <div className="col-span-12 flex flex-col justify-center p-6 md:col-span-10 md:p-16 lg:p-20">
            <div className="mb-6 flex items-center gap-2">
              <Cpu className="h-5 w-5 text-indigo-500" />
              <span className="font-mono text-sm font-bold text-indigo-500">
                /root/index.tsx
              </span>
            </div>

            <h1 className="text-5xl font-black leading-[0.9] tracking-tighter text-slate-900 md:text-7xl lg:text-9xl dark:text-white">
              BUILDING <br />
              THE{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-cyan-500">
                INVISIBLE
              </span>{" "}
              <br />
              BACKBONE.
            </h1>

            <div className="mt-12 grid gap-12 md:grid-cols-2">
              <p className="max-w-md text-lg leading-relaxed text-slate-600 dark:text-slate-400">
                We are a technical product agency. We don't just design pretty
                interfaces; we engineer the heavy-lifting infrastructure that
                powers them.
              </p>

              <div className="flex flex-col items-start justify-end gap-4">
                <Link
                  href="/contact"
                  className="group flex w-full items-center justify-between border-b border-slate-900 pb-2 text-xl font-bold text-slate-900 transition-colors hover:text-indigo-600 dark:border-white dark:text-white dark:hover:text-indigo-400"
                >
                  Initiate Project
                  <ArrowRight className="h-6 w-6 -rotate-45 transition-transform group-hover:rotate-0" />
                </Link>
                <Link
                  href="/services"
                  className="group flex w-full items-center justify-between border-b border-slate-300 pb-2 text-sm font-bold text-slate-500 transition-colors hover:text-slate-900 dark:border-white/20 dark:text-slate-500 dark:hover:text-white"
                >
                  Explore Capabilities
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Vertical Metrics */}
          <div className="col-span-1 hidden flex-col border-l border-slate-300 md:flex dark:border-white/10">
            <div className="flex flex-1 flex-col items-center justify-center gap-2 border-b border-slate-300 p-2 dark:border-white/10">
              <Wifi className="h-4 w-4 text-emerald-500" />
              <span className="font-mono text-[10px] text-emerald-500">
                99.9%
              </span>
            </div>
            <div className="flex flex-1 flex-col items-center justify-center gap-2 border-b border-slate-300 p-2 dark:border-white/10">
              <Globe className="h-4 w-4 text-slate-400" />
              <span className="font-mono text-[10px] text-slate-400">
                Global
              </span>
            </div>
            <div className="flex flex-1 flex-col items-center justify-center gap-2 p-2">
              <Crosshair className="h-4 w-4 text-slate-400" />
            </div>
          </div>
        </div>

        {/* --- ROW 3: Bottom Ticker --- */}
        <div className="grid grid-cols-12 border-t border-slate-300 dark:border-white/10">
          <div className="col-span-12 flex overflow-hidden whitespace-nowrap py-3">
            <div className="animate-ticker flex gap-8 font-mono text-xs uppercase text-slate-400">
              {Array(10)
                .fill("Strategy // Design // Engineering // Scale // ")
                .map((item, i) => (
                  <span
                    key={i}
                    className="opacity-50 hover:opacity-100 transition-opacity"
                  >
                    {item}
                  </span>
                ))}
            </div>
          </div>
        </div>

        {/* --- Absolute Crosshairs at Corners (Decoration) --- */}
        <div className="absolute -left-3 -top-3 h-6 w-6 text-slate-400 dark:text-white/20">
          <Crosshair strokeWidth={1} />
        </div>
        <div className="absolute -right-3 -top-3 h-6 w-6 text-slate-400 dark:text-white/20">
          <Crosshair strokeWidth={1} />
        </div>
        <div className="absolute -bottom-3 -left-3 h-6 w-6 text-slate-400 dark:text-white/20">
          <Crosshair strokeWidth={1} />
        </div>
        <div className="absolute -bottom-3 -right-3 h-6 w-6 text-slate-400 dark:text-white/20">
          <Crosshair strokeWidth={1} />
        </div>
      </div>

      <style jsx>{`
        @keyframes scan-down {
          0% {
            top: -10%;
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            top: 110%;
            opacity: 0;
          }
        }
        .animate-scan-down {
          animation: scan-down 8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        @keyframes ticker {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-ticker {
          animation: ticker 30s linear infinite;
        }
      `}</style>
    </section>
  );
}

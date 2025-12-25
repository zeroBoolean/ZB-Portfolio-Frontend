"use client";

import services from "@/data/services";
import Link from "next/link";
import { ArrowRight, Check, Sparkles, Layers, ArrowUpRight } from "lucide-react";

// --- Components ---

/**
 * A noisy texture overlay for a premium, tactile feel
 */
function NoiseTexture({ opacity = 0.05 }: { opacity?: number }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='${opacity}'/%3E%3C/svg%3E")`,
        mixBlendMode: "overlay",
      }}
    />
  );
}

/**
 * Minimalist pill badge
 */
function ModernBadge({ children, color = "slate" }: { children: React.ReactNode; color?: "slate" | "indigo" }) {
  const styles =
    color === "indigo"
      ? "bg-indigo-500/10 text-indigo-600 border-indigo-200 dark:border-indigo-800 dark:text-indigo-300"
      : "bg-slate-100 text-slate-600 border-slate-200 dark:bg-white/5 dark:text-slate-300 dark:border-white/10";

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${styles}`}
    >
      {children}
    </span>
  );
}

export default function ServicesBento() {
  const primary = services[0];
  const rest = services.slice(1);

  return (
    <section id="services" className="relative bg-slate-50 py-24 dark:bg-[#0a0a0a]">
      {/* Background Decorative Blobs (Subtler) */}
      <div className="absolute left-0 top-0 h-[500px] w-[500px] -translate-x-1/3 -translate-y-1/3 rounded-full bg-gradient-to-br from-blue-400/20 to-indigo-400/20 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-[500px] w-[500px] translate-x-1/3 translate-y-1/3 rounded-full bg-gradient-to-br from-emerald-400/10 to-teal-400/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        
        {/* Header Section */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white md:text-5xl">
              Solutions geared for <br />
              <span className="text-indigo-600 dark:text-indigo-400">exponential growth.</span>
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
              From foundational infrastructure to cutting-edge user experiences, we map out the technology you need.
            </p>
          </div>
          <Link
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
          >
            Book a Consultation
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* The Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          
          {/* PRIMARY CARD (Takes up 5 columns, tall vertical style) */}
          {primary && (
            <div className="group relative flex flex-col overflow-hidden rounded-[2rem] bg-slate-900 p-8 shadow-2xl lg:col-span-5 dark:bg-[#111] dark:ring-1 dark:ring-white/10">
              <NoiseTexture opacity={0.15} />
              
              {/* Top Content */}
              <div className="relative z-10 flex-1">
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500 text-white shadow-lg shadow-indigo-500/30">
                  {primary.icon ? <primary.icon className="h-7 w-7" /> : <Sparkles className="h-7 w-7" />}
                </div>

                <h3 className="text-3xl font-bold text-white">{primary.title}</h3>
                <p className="mt-3 text-slate-400">{primary.desc}</p>

                <div className="mt-8 space-y-3">
                  {primary.points.map((p: string) => (
                    <div key={p} className="flex items-start gap-3">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-indigo-400" />
                      <span className="text-sm font-medium text-slate-300">{p}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Action Area */}
              <div className="relative z-10 mt-10 border-t border-white/10 pt-6">
                <Link
                  href="#contact"
                  className="flex w-full items-center justify-between rounded-xl bg-white/5 p-4 transition hover:bg-white/10 group-hover:bg-white/10"
                >
                  <span className="font-semibold text-white">Explore {primary.title}</span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-900 transition group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </Link>
              </div>

              {/* Decorative Gradient Blob inside card */}
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-indigo-500/20 blur-[80px] transition-all duration-700 group-hover:bg-indigo-500/30" />
            </div>
          )}

          {/* SECONDARY CARDS (Grid of 2 columns inside the remaining 7 cols) */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {rest.map((s, idx) => {
              const Icon = s.icon || Layers;
              
              return (
                <div
                  key={s.title}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/5 dark:bg-[#111] dark:hover:border-white/10"
                >
                  <div>
                    <div className="mb-4 flex items-start justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-900 transition-colors group-hover:bg-indigo-50 group-hover:text-indigo-600 dark:bg-white/5 dark:text-white dark:group-hover:bg-indigo-500/20 dark:group-hover:text-indigo-400">
                        <Icon className="h-6 w-6" />
                      </div>
                      {/* Subtle Arrow that appears on hover */}
                      <ArrowRight className="h-5 w-5 -translate-x-2 text-indigo-500 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                      {s.desc}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {s.points.slice(0, 3).map((p: string) => (
                      <ModernBadge key={p}>{p}</ModernBadge>
                    ))}
                  </div>
                </div>
              );
            })}

            {/* "Custom" Call to Action Card - Fits into the grid flow */}
            <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-[2rem] border-2 border-dashed border-slate-300 bg-slate-50/50 p-6 text-center transition hover:border-indigo-400 hover:bg-indigo-50/50 dark:border-white/10 dark:bg-white/5 dark:hover:border-indigo-500/50">
               <div className="mb-4 rounded-full bg-white p-3 shadow-sm dark:bg-white/10">
                 <Sparkles className="h-6 w-6 text-indigo-500" />
               </div>
               <h3 className="text-lg font-bold text-slate-900 dark:text-white">Need something custom?</h3>
               <Link href="#contact" className="mt-2 text-sm font-medium text-slate-600 underline decoration-indigo-400 decoration-2 underline-offset-4 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400">
                 Let's architect a specific solution
               </Link>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
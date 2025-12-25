"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Globe, Play } from "lucide-react";

export default function HeroSwissClean() {
  return (
    <section className="relative min-h-screen w-full bg-white pt-24 text-black selection:bg-black selection:text-white">
      
      {/* Decorative Grid Lines (Very subtle) */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '100px 100px' }}></div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col px-6 md:px-12">
        
        {/* --- Top Row: Brand & Status --- */}
        <div className="mb-12 flex items-start justify-between border-b-2 border-black pb-8">
          <div className="flex items-center gap-3">
            <div className="h-4 w-4 bg-orange-600"></div> {/* Brand Square */}
            <span className="font-bold uppercase tracking-widest text-black">
              Digital Agency ©2025
            </span>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-black bg-slate-100 px-4 py-1.5 md:flex">
            <div className="h-2 w-2 animate-pulse rounded-full bg-green-600"></div>
            <span className="text-xs font-bold uppercase tracking-wide">Available for Work</span>
          </div>
        </div>

        {/* --- Middle Row: MASSIVE HEADLINE --- */}
        <div className="relative">
          <h1 className="text-[12vw] font-black leading-[0.85] tracking-tighter text-black md:text-[8rem]">
            WE BUILD <br />
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">
              BRANDS
            </span> <br />
            THAT SELL.
          </h1>
          
          {/* Floating Element (Optional Video/Image Preview) */}
          <div className="absolute right-0 top-1/2 hidden h-64 w-96 -translate-y-1/2 rotate-3 overflow-hidden rounded-xl border-4 border-black bg-slate-200 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] lg:block transition-transform hover:rotate-0 hover:scale-105">
             {/* Replace with your image */}
             <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                <span className="text-xl font-bold text-gray-400">Showreel Preview</span>
             </div>
             <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity hover:opacity-100 bg-black/20">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-black">
                   <Play className="h-6 w-6 ml-1 fill-black" />
                </div>
             </div>
          </div>
        </div>

        {/* --- Bottom Row: Description & CTA --- */}
        <div className="mt-16 grid grid-cols-1 gap-12 border-t-2 border-black pt-12 lg:grid-cols-12">
          
          {/* Description */}
          <div className="lg:col-span-7">
            <p className="max-w-2xl text-2xl font-medium leading-normal text-slate-800">
              We are a no-nonsense product studio. We combine 
              <span className="bg-orange-100 px-1 font-bold">strategic design</span> with 
              <span className="bg-blue-100 px-1 font-bold">solid engineering</span> to launch products that users actually love.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
            <Link
              href="/contact"
              className="group relative flex w-full items-center justify-between overflow-hidden bg-black px-8 py-6 text-xl font-bold text-white transition-all hover:bg-orange-600 md:w-auto md:min-w-[280px]"
            >
              <span>Start Project</span>
              <ArrowUpRight className="h-6 w-6 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>
            
            <Link
              href="/services"
              className="group flex w-full items-center justify-between border-2 border-black bg-transparent px-8 py-6 text-xl font-bold text-black transition-colors hover:bg-black hover:text-white md:w-auto md:min-w-[280px]"
            >
              <span>Our Services</span>
              <Globe className="h-6 w-6" />
            </Link>
          </div>
        </div>

        {/* --- Ticker at Bottom --- */}
        <div className="mt-20 overflow-hidden border-y-2 border-black py-4 bg-yellow-300">
           <div className="flex animate-marquee whitespace-nowrap text-lg font-black uppercase tracking-widest text-black">
              <span className="mx-8">Strategy</span> • <span className="mx-8">UX/UI Design</span> • <span className="mx-8">Web Development</span> • <span className="mx-8">Mobile Apps</span> • <span className="mx-8">Branding</span> • <span className="mx-8">Strategy</span> • <span className="mx-8">UX/UI Design</span> • <span className="mx-8">Web Development</span>
           </div>
        </div>

      </div>

      <style jsx>{`
        .animate-marquee {
          animation: marquee 15s linear infinite;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
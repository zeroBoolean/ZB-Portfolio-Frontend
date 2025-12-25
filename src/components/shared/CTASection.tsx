"use client";

import { useState } from "react";
import { ArrowRight, Copy, Check, Mail } from "lucide-react";
import Link from "next/link";

export default function CTASection() {
  const [copied, setCopied] = useState(false);
  const email = "hello@youragency.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative overflow-hidden bg-[#050505] py-32">
      {/* --- Background Animation: "Warp Grid" --- */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-indigo-500 opacity-20 blur-[100px]"></div>
      </div>

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        {/* Floating Tag */}
        <div className="mb-8 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-indigo-300 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500"></span>
            </span>
            Accepting new projects for Q4
          </span>
        </div>

        {/* Headline */}
        <h2 className="bg-gradient-to-b from-white to-white/40 bg-clip-text text-5xl font-black tracking-tight text-transparent md:text-7xl">
          Ready to build the <br />
          <span className="text-white">next big thing?</span>
        </h2>

        <p className="mx-auto mt-8 max-w-2xl text-lg text-slate-400 md:text-xl">
          Stop staring at the ceiling. Let's turn those rough sketches into a
          shipped product. The timeline starts when you click the button.
        </p>

        {/* Action Buttons */}
        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          {/* Primary Button */}
          <Link
            href="/contact"
            className="group relative inline-flex h-14 items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-8 text-base font-bold text-black transition-all hover:bg-slate-200"
          >
            <span className="relative z-10">Book a Discovery Call</span>
            <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1" />

            {/* Hover Glow Effect inside button */}
            <div className="absolute inset-0 -z-0 translate-y-[100%] bg-gradient-to-r from-indigo-300 via-purple-300 to-indigo-300 transition-transform duration-500 group-hover:translate-y-[0%]" />
          </Link>

          {/* Secondary "Copy Email" Button */}
          <button
            onClick={handleCopy}
            className="group inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 text-base font-medium text-white backdrop-blur-sm transition-all hover:bg-white/10"
          >
            {copied ? (
              <Check className="h-4 w-4 text-emerald-400" />
            ) : (
              <Mail className="h-4 w-4 text-slate-400" />
            )}
            <span className={copied ? "text-emerald-400" : "text-slate-300"}>
              {copied ? "Copied to clipboard!" : "hello@agency.com"}
            </span>
            {!copied && (
              <Copy className="ml-2 h-3.5 w-3.5 opacity-50 transition-opacity group-hover:opacity-100" />
            )}
          </button>
        </div>

        {/* Footer Note */}
        <p className="mt-8 text-sm text-slate-600">
          Response time: usually under 2 hours.
        </p>
      </div>
    </section>
  );
}

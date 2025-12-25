"use client";

import { ArrowUpRight } from "lucide-react";

const faqs = [
  {
    id: "01",
    category: "Money",
    question: "Do you work on a fixed-price or hourly basis?",
    answer: "We prefer Fixed Price. It protects you from budget creep. We define the scope, set the price, and sticking to it. For undefined or evolving products, we switch to a Retainer model where you book a dedicated team by the month.",
    color: "bg-emerald-500",
    bg: "bg-emerald-50 dark:bg-[#0a0f0d]",
    border: "border-emerald-200 dark:border-emerald-900",
  },
  {
    id: "02",
    category: "Speed",
    question: "How long does it take to build an MVP?",
    answer: "Usually 4-6 weeks. We don't believe in 6-month development cycles. We build the core features fast, ship it to real users, and then iterate based on data. Speed is the ultimate competitive advantage.",
    color: "bg-blue-500",
    bg: "bg-blue-50 dark:bg-[#0a0d14]",
    border: "border-blue-200 dark:border-blue-900",
  },
  {
    id: "03",
    category: "Ownership",
    question: "Do I own the code and intellectual property?",
    answer: "100%. We are a 'work for hire' studio. Once the final invoice is paid, we transfer the GitHub repository, design files, and all assets to your organization. We don't hold your IP hostage.",
    color: "bg-violet-500",
    bg: "bg-violet-50 dark:bg-[#0e0a14]",
    border: "border-violet-200 dark:border-violet-900",
  },
  {
    id: "04",
    category: "Support",
    question: "What happens if things break after launch?",
    answer: "You get a 30-day warranty included. Any bugs found in the first month are fixed for free. After that, we offer simple maintenance packages to keep dependencies updated and servers healthy.",
    color: "bg-rose-500",
    bg: "bg-rose-50 dark:bg-[#140a0a]",
    border: "border-rose-200 dark:border-rose-900",
  },
];

export default function FAQStickyStack() {
  return (
    <section className="relative bg-white py-24 dark:bg-[#050505]">
      <div className="mx-auto max-w-5xl px-6">
        
        {/* Header */}
        <div className="mb-24 md:text-center">
          <h2 className="text-4xl font-bold tracking-tight text-slate-900 md:text-6xl dark:text-white">
            Common <span className="text-slate-400">Questions.</span>
          </h2>
          <p className="mt-6 text-lg text-slate-600 dark:text-slate-400">
            Scroll to uncover the details.
          </p>
        </div>

        <div className="relative space-y-8">
          {faqs.map((card, index) => (
            <div
              key={card.id}
              className={`sticky top-0 mx-auto flex w-full max-w-4xl flex-col gap-6 rounded-[2.5rem] border-2 p-8 shadow-2xl transition-transform md:flex-row md:p-12 ${card.bg} ${card.border}`}
              // We calculate a custom top offset so they stack nicely visible
              // e.g. Top: 100px, 120px, 140px...
              style={{ top: `${100 + index * 15}px` }} 
            >
              
              {/* Left Column: Number & Category */}
              <div className="flex flex-row items-center justify-between gap-4 md:w-1/4 md:flex-col md:items-start md:justify-start">
                <span className="font-mono text-6xl font-black text-slate-900/5 dark:text-white/5 md:text-8xl">
                  {card.id}
                </span>
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-white ${card.color}`}
                >
                  {card.category}
                </span>
              </div>

              {/* Right Column: Question & Answer */}
              <div className="md:w-3/4 md:pt-4">
                <h3 className="text-2xl font-bold leading-tight text-slate-900 dark:text-white md:text-3xl">
                  {card.question}
                </h3>
                <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
                  {card.answer}
                </p>
              </div>

            </div>
          ))}

          {/* Final CTA Card - Stacks on top of everything at the end */}
          <div
            className="sticky mx-auto flex w-full max-w-4xl flex-col items-center justify-center gap-6 rounded-[2.5rem] bg-slate-900 p-12 text-center text-white shadow-2xl dark:bg-white dark:text-black"
            style={{ top: `${100 + faqs.length * 15}px` }}
          >
            <h3 className="text-3xl font-bold">Have a different question?</h3>
            <p className="max-w-md text-slate-400 dark:text-slate-600">
              We're transparent about our process. Let's hop on a call and clear things up.
            </p>
            <a
              href="#contact"
              className="group mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-sm font-bold text-slate-900 transition hover:bg-slate-200 dark:bg-black dark:text-white"
            >
              Contact Us
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        {/* Spacer to allow full scroll past the stack */}
        <div className="h-24"></div>
      </div>
    </section>
  );
}
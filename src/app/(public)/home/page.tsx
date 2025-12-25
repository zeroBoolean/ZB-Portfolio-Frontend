"use client";

import FAQSection from "@/components/home/FAQSection";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import ProcessSection from "@/components/home/Process";
import OurServices from "@/components/home/Services";
import Testimonials from "@/components/home/Testimonials";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import CTASection from "./../../../components/shared/CTASection";
import Hero from "@/components/home/Hero";
import HeroMosaic from "@/components/home/HeroMosaic";
import HeroPerspective from "@/components/home/HeroPersPective";
import HeroBlueprint from "@/components/home/HeroBluePrint";
import HeroTunnel from "@/components/home/HeroSwissClean";
import HeroSwissClean from "@/components/home/HeroSwissClean";

const services = [
  {
    title: "Web Design & UI",
    desc: "Sharp layouts, accessible components, and a design system that scales.",
    points: ["Figma to production", "Design systems", "Accessibility"],
  },
  {
    title: "Next.js Development",
    desc: "Fast, SEO-ready websites with clean architecture and modern tooling.",
    points: ["App Router", "SSR/ISR", "Performance tuning"],
  },
  {
    title: "E-commerce",
    desc: "Conversion-focused storefronts with reliable checkout and integrations.",
    points: ["Shopify / headless", "Payments", "Product CMS"],
  },
  {
    title: "Maintenance & Growth",
    desc: "Ongoing improvements, fixes, monitoring, and experiments that move numbers.",
    points: ["Bug fixes", "Analytics", "A/B support"],
  },
];

const steps = [
  {
    k: "01",
    title: "Discover",
    desc: "We learn goals, users, and constraints. Then we map the plan.",
  },
  {
    k: "02",
    title: "Design",
    desc: "We build page structure, UI kit, and a clear content flow.",
  },
  {
    k: "03",
    title: "Build",
    desc: "Next.js implementation with clean components and best practices.",
  },
  {
    k: "04",
    title: "Launch",
    desc: "QA, performance checks, SEO basics, then deployment and handover.",
  },
];

const projects = [
  {
    name: "Northwind Studio",
    tag: "Marketing site + CMS",
    result: "+38% lead conversion",
    href: "#",
  },
  {
    name: "BrightCart",
    tag: "Headless e-commerce",
    result: "LCP under 1.8s",
    href: "#",
  },
  {
    name: "Atlas Consulting",
    tag: "Service landing pages",
    result: "Ranked top 3 for 6 keywords",
    href: "#",
  },
];

const faqs = [
  {
    q: "How long does a typical website take?",
    a: "Most projects take 2 to 6 weeks, depending on pages, content readiness, and integrations.",
  },
  {
    q: "Do you help with copy and images?",
    a: "Yes. We can refine your copy, create content structure, and guide asset selection or production.",
  },
  {
    q: "What happens after launch?",
    a: "You can take full ownership, or we can keep a maintenance plan for updates, monitoring, and improvements.",
  },
];

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function GradientText({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-gradient-to-r from-fuchsia-600 via-violet-600 to-sky-600 bg-clip-text text-transparent">
      {children}
    </span>
  );
}

/**
 * Title helper:
 * Provide titleParts like: ["Everything you need for a", "strong", "launch"]
 * The middle part becomes gradient, keeping 1 word (or short phrase) emphasized.
 */
function SectionTitle({
  eyebrow,
  titleParts,
  desc,
}: {
  eyebrow: string;
  titleParts: [string, string, string];
  desc: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <div className="text-xs uppercase tracking-widest text-slate-500">
        {eyebrow}
      </div>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
        {titleParts[0]} <GradientText>{titleParts[1]}</GradientText>{" "}
        {titleParts[2]}
      </h2>
      <p className="mt-3 text-base text-slate-600">{desc}</p>
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs text-slate-700 shadow-sm">
      {children}
    </span>
  );
}

export default function HomePage() {
  const [mode, setMode] = useState<"light" | "dark">("light");

  // Apply theme class globally
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", mode === "dark");
  }, [mode]);

  const year = useMemo(() => 2025, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-white text-slate-900 dark:from-[#070A12] dark:via-[#0B1020] dark:to-[#070A12] dark:text-white">
      {/* Header */}
      {/* <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/70 backdrop-blur dark:border-white/10 dark:bg-[#070A12]/60">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/5">
              <div className="h-4 w-4 rounded-md bg-gradient-to-r from-fuchsia-600 via-violet-600 to-sky-600" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold">Nova Web Studio</div>
              <div className="text-xs text-slate-500 dark:text-white/60">
                Design · Next.js · Growth
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-sm text-slate-600 md:flex dark:text-white/70">
            <a
              className="hover:text-slate-900 dark:hover:text-white"
              href="#services"
            >
              Services
            </a>
            <a
              className="hover:text-slate-900 dark:hover:text-white"
              href="#work"
            >
              Work
            </a>
            <a
              className="hover:text-slate-900 dark:hover:text-white"
              href="#process"
            >
              Process
            </a>
            <a
              className="hover:text-slate-900 dark:hover:text-white"
              href="#faq"
            >
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle mode={mode} setMode={setMode} />
            <Link
              href="#contact"
              className="hidden rounded-xl border border-slate-200 bg-white/70 px-4 py-2 text-sm text-slate-700 shadow-sm hover:bg-white md:inline-flex dark:border-white/15 dark:bg-white/5 dark:text-white/90 dark:hover:bg-white/10"
            >
              Book a call
            </Link>
            <Link
              href="#contact"
              className="inline-flex rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 dark:bg-white dark:text-[#0B0F17] dark:hover:bg-white/90"
            >
              Get a quote
            </Link>
          </div>
        </div>
      </header> */}

      <section className="relative overflow-hidden">
        {/* soft background glow */}
        <div className="pointer-events-none absolute inset-0">
          <div
            className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full 
                    bg-gradient-to-r from-fuchsia-200 via-violet-200 to-sky-200 
                    blur-3xl opacity-70
                    dark:from-white/10 dark:via-white/10 dark:to-white/10"
          />
          <div
            className="absolute -bottom-32 right-16 h-80 w-80 rounded-full 
                    bg-gradient-to-r from-sky-200 via-violet-200 to-fuchsia-200 
                    blur-3xl opacity-60
                    dark:from-white/10 dark:via-white/10 dark:to-white/10"
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-24 md:py-32">
          <div className="max-w-3xl">
            {/* small eyebrow */}
            <p className="text-sm font-medium text-slate-500 dark:text-white/60">
              Web Design · Next.js · Performance
            </p>

            {/* main headline */}
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl md:text-6xl dark:text-white">
              We build websites that feel{" "}
              <span className="bg-gradient-to-r from-fuchsia-600 via-violet-600 to-sky-600 bg-clip-text text-transparent">
                premium
              </span>
              .
            </h1>

            {/* sub text */}
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 dark:text-white/75">
              Clean interfaces, fast load times, and thoughtful engineering.
              Built for businesses that care about quality.
            </p>

            {/* actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-xl 
                     bg-slate-900 px-6 py-3 text-sm font-medium text-white 
                     hover:bg-slate-800
                     dark:bg-white dark:text-[#0B0F17] dark:hover:bg-white/90"
              >
                Start a project
              </a>

              <a
                href="#work"
                className="inline-flex items-center justify-center rounded-xl 
                     border border-slate-200 bg-white/70 px-6 py-3 text-sm text-slate-700 
                     shadow-sm hover:bg-white
                     dark:border-white/15 dark:bg-white/5 dark:text-white/90 dark:hover:bg-white/10"
              >
                See our work
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* হিরোর মারামারি */}
      <Hero />
      <HeroMosaic />
      <HeroPerspective />
      <HeroBlueprint/>
      <HeroSwissClean/>

      {/* হিরোর মারামারি */}
      <FeaturedProjects />
      <OurServices />
      <ProcessSection />

      <Testimonials />

      <FAQSection />
      <CTASection />
      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* soft blobs */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-gradient-to-r from-fuchsia-200 via-violet-200 to-sky-200 blur-3xl dark:from-white/10 dark:via-white/10 dark:to-white/10" />
          <div className="absolute -bottom-24 right-8 h-72 w-72 rounded-full bg-gradient-to-r from-sky-200 via-violet-200 to-fuchsia-200 blur-3xl dark:from-white/10 dark:via-white/10 dark:to-white/10" />
        </div>

        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <div className="flex flex-wrap gap-2">
              <Badge>Next.js + Tailwind</Badge>
              <Badge>SEO-ready</Badge>
              <Badge>Fast delivery</Badge>
            </div>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
              Websites that feel <GradientText>premium</GradientText> and load
              fast.
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-white/75">
              We design and build modern websites for service businesses and
              startups. Clean UI, solid engineering, and a launch plan that
              stays simple.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#contact"
                className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white hover:bg-slate-800 dark:bg-white dark:text-[#0B0F17] dark:hover:bg-white/90"
              >
                Start a project
              </Link>
              <Link
                href="#work"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white/70 px-5 py-3 text-sm text-slate-700 shadow-sm hover:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white/90 dark:hover:bg-white/10"
              >
                See recent work
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-3 rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-sm dark:border-white/10 dark:bg-white/5">
              <div>
                <div className="text-2xl font-semibold">2–6w</div>
                <div className="text-xs text-slate-500 dark:text-white/60">
                  Typical delivery
                </div>
              </div>
              <div>
                <div className="text-2xl font-semibold">90+</div>
                <div className="text-xs text-slate-500 dark:text-white/60">
                  PageSpeed focus
                </div>
              </div>
              <div>
                <div className="text-2xl font-semibold">5★</div>
                <div className="text-xs text-slate-500 dark:text-white/60">
                  Client reviews
                </div>
              </div>
            </div>
          </div>

          {/* Right card */}
          <div className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium text-slate-900 dark:text-white/90">
                Project <GradientText>estimate</GradientText>
              </div>
              <span className="text-xs text-slate-500 dark:text-white/60">
                Reply within 24h
              </span>
            </div>

            {/* use div instead of form to avoid project-specific form handlers */}
            <div className="mt-6 grid gap-3">
              <input
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-slate-400 dark:border-white/10 dark:bg-[#0B0F17]/40 dark:text-white dark:placeholder:text-white/40 dark:focus:border-white/30"
                placeholder="Name"
              />
              <input
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-slate-400 dark:border-white/10 dark:bg-[#0B0F17]/40 dark:text-white dark:placeholder:text-white/40 dark:focus:border-white/30"
                placeholder="Email"
                type="email"
              />
              <select className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-slate-400 dark:border-white/10 dark:bg-[#0B0F17]/40 dark:text-white/80 dark:focus:border-white/30">
                <option value="website">Website redesign</option>
                <option value="landing">Landing page</option>
                <option value="ecom">E-commerce</option>
                <option value="maintenance">Maintenance</option>
              </select>
              <textarea
                className="min-h-[120px] w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-slate-400 dark:border-white/10 dark:bg-[#0B0F17]/40 dark:text-white dark:placeholder:text-white/40 dark:focus:border-white/30"
                placeholder="Tell us what you need (pages, deadline, examples)"
              />
              <button
                type="button"
                className="mt-1 inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white hover:bg-slate-800 dark:bg-white dark:text-[#0B0F17] dark:hover:bg-white/90"
              >
                Request estimate
              </button>
              <p className="text-xs text-slate-500 dark:text-white/50">
                No spam. Just a quick reply with next steps and a rough quote
                range.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section
        id="services"
        className="border-t border-slate-200/70 dark:border-white/10"
      >
        <div className="mx-auto max-w-6xl px-4 py-16">
          <SectionTitle
            eyebrow="Services"
            titleParts={["Everything you need for a", "strong", "launch"]}
            desc="Clear deliverables, simple communication, and work that is easy to maintain later."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {services.map((s) => (
              <div
                key={s.title}
                className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
              >
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-white/70">
                  {s.desc}
                </p>
                <ul className="mt-4 grid gap-2 text-sm text-slate-700 dark:text-white/75">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <span className="mt-1 inline-block h-2 w-2 rounded-full bg-gradient-to-r from-fuchsia-600 via-violet-600 to-sky-600" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work */}
      <section
        id="work"
        className="border-t border-slate-200/70 dark:border-white/10"
      >
        <div className="mx-auto max-w-6xl px-4 py-16">
          <SectionTitle
            eyebrow="Selected work"
            titleParts={["A few projects we", "shipped", "recently"]}
            desc="Short timelines, clean UI, and measurable improvements."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {projects.map((p) => (
              <a
                key={p.name}
                href={p.href}
                className="group rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
              >
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    {p.name}
                  </div>
                  <div className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/5">
                    <div className="h-4 w-4 rounded-md bg-gradient-to-r from-fuchsia-600 via-violet-600 to-sky-600" />
                  </div>
                </div>
                <div className="mt-3 text-sm text-slate-600 dark:text-white/70">
                  {p.tag}
                </div>
                <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-[#0B0F17]/30">
                  <div className="text-xs text-slate-500 dark:text-white/60">
                    Result
                  </div>
                  <div className="mt-1 text-sm font-medium text-slate-900 dark:text-white">
                    {p.result}
                  </div>
                </div>
                <div className="mt-4 text-sm text-slate-700 group-hover:text-slate-900 dark:text-white/70 dark:group-hover:text-white">
                  View case study →
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section
        id="process"
        className="border-t border-slate-200/70 dark:border-white/10"
      >
        <div className="mx-auto max-w-6xl px-4 py-16">
          <SectionTitle
            eyebrow="Process"
            titleParts={["Simple steps,", "no", "confusion"]}
            desc="You always know what is happening, what is next, and what we need from you."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-4">
            {steps.map((s) => (
              <div
                key={s.k}
                className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm dark:border-white/10 dark:bg-white/5"
              >
                <div className="text-xs text-slate-500 dark:text-white/60">
                  {s.k}
                </div>
                <div className="mt-2 text-base font-semibold text-slate-900 dark:text-white">
                  {s.title}
                </div>
                <div className="mt-2 text-sm text-slate-600 dark:text-white/70">
                  {s.desc}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
            <div className="grid gap-6 md:grid-cols-3">
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  What you <GradientText>get</GradientText>
                </div>
                <p className="mt-2 text-sm text-slate-600 dark:text-white/70">
                  A complete handover with clean code, basic SEO setup, and
                  guidance for edits.
                </p>
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  What we <GradientText>need</GradientText>
                </div>
                <p className="mt-2 text-sm text-slate-600 dark:text-white/70">
                  Your goals, a few examples you like, and access to domain and
                  hosting when ready.
                </p>
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  How we <GradientText>work</GradientText>
                </div>
                <p className="mt-2 text-sm text-slate-600 dark:text-white/70">
                  Short updates, clear checklists, and quick review links. No
                  long meetings.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t border-slate-200/70 dark:border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <SectionTitle
            eyebrow="Testimonials"
            titleParts={["Clients usually mention", "two", "things"]}
            desc="Speed, and how easy the site is to manage after delivery."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                quote:
                  "Clean delivery. The site feels premium and it loads noticeably faster than our old one.",
                name: "Ayesha H.",
                role: "Founder, service business",
              },
              {
                quote:
                  "They asked the right questions early, so we did not waste time later. Launch was smooth.",
                name: "Daniel R.",
                role: "Ops, SaaS team",
              },
              {
                quote:
                  "We can update pages ourselves now. That alone saved us a lot every month.",
                name: "Mina K.",
                role: "Marketing lead",
              },
            ].map((t) => (
              <div
                key={t.name}
                className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm dark:border-white/10 dark:bg-white/5"
              >
                <p className="text-sm leading-relaxed text-slate-700 dark:text-white/80">
                  “{t.quote}”
                </p>
                <div className="mt-6 text-sm font-semibold text-slate-900 dark:text-white">
                  {t.name}
                </div>
                <div className="text-xs text-slate-500 dark:text-white/60">
                  {t.role}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="border-t border-slate-200/70 dark:border-white/10"
      >
        <div className="mx-auto max-w-6xl px-4 py-16">
          <SectionTitle
            eyebrow="FAQ"
            titleParts={["Quick", "answers", "for you"]}
            desc="If you have a question not listed here, send a short message and we will reply."
          />

          <div className="mx-auto mt-10 max-w-3xl space-y-3">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="rounded-2xl border border-slate-200 bg-white/70 p-5 shadow-sm open:bg-white dark:border-white/10 dark:bg-white/5 dark:open:bg-white/10"
              >
                <summary className="cursor-pointer list-none text-sm font-semibold text-slate-900 dark:text-white">
                  {f.q}
                </summary>
                <p className="mt-3 text-sm text-slate-600 dark:text-white/70">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="border-t border-slate-200/70 dark:border-white/10"
      >
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="rounded-3xl border border-slate-200 bg-white/70 p-8 shadow-sm md:p-10 dark:border-white/10 dark:bg-white/5">
            <div className="grid gap-8 md:grid-cols-2 md:items-center">
              <div>
                <div className="text-xs uppercase tracking-widest text-slate-500 dark:text-white/60">
                  Ready when you are
                </div>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
                  Tell us what you are <GradientText>building</GradientText>.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-white/70">
                  Share your goal, deadline, and any examples. We will reply
                  with a clear plan and a quote range.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <Badge>Fixed-price projects</Badge>
                  <Badge>Milestones</Badge>
                  <Badge>Maintenance available</Badge>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#0B0F17]/30">
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  Contact
                </div>
                <div className="mt-4 grid gap-3 text-sm text-slate-700 dark:text-white/75">
                  <div className="rounded-xl border border-slate-200 bg-white/70 p-4 dark:border-white/10 dark:bg-white/5">
                    Email: hello@novaweb.studio
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white/70 p-4 dark:border-white/10 dark:bg-white/5">
                    Availability: Mon–Sat, 10:00–20:00
                  </div>
                  <Link
                    href="#"
                    className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white hover:bg-slate-800 dark:bg-white dark:text-[#0B0F17] dark:hover:bg-white/90"
                  >
                    Book a 15-min call
                  </Link>
                  <div className="text-xs text-slate-500 dark:text-white/50">
                    Replace these with your real email, Calendly, or form
                    action.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <footer className="mt-10 flex flex-col gap-3 border-t border-slate-200/70 pt-8 text-xs text-slate-500 md:flex-row md:items-center md:justify-between dark:border-white/10 dark:text-white/50">
            <div>© {year} Nova Web Studio. All rights reserved.</div>
            <div className="flex gap-4">
              <a
                className="hover:text-slate-700 dark:hover:text-white/70"
                href="#"
              >
                Privacy
              </a>
              <a
                className="hover:text-slate-700 dark:hover:text-white/70"
                href="#"
              >
                Terms
              </a>
              <a
                className="hover:text-slate-700 dark:hover:text-white/70"
                href="#"
              >
                LinkedIn
              </a>
            </div>
          </footer>
        </div>
      </section>
    </div>
  );
}

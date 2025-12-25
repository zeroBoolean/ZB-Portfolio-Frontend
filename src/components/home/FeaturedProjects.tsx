import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
// Make sure this file now exports your new "dummyProjects" array or your API data
import { featuredProjects } from "@/data/projects";

export default function FeaturedProjects() {
  return (
    <section id="work" className="relative overflow-hidden bg-white py-24 dark:bg-[#050505]">
      {/* Background Ambience */}
      <div className="pointer-events-none absolute left-0 top-0 h-full w-full overflow-hidden">
        <div className="absolute left-1/4 top-0 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-slate-200/50 blur-[100px] dark:bg-white/5" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        
        {/* --- Header Section with Gradient Highlight --- */}
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold uppercase tracking-widest text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
              <Sparkles className="h-3 w-3 text-fuchsia-500" />
              Selected Work
            </div>
            
            {/* The One/Two Liner with Highlight */}
            <h2 className="text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 md:text-6xl dark:text-white">
              We craft digital products that are <br />
              <span className="bg-gradient-to-r from-fuchsia-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                simply unforgettable.
              </span>
            </h2>
          </div>

          <div className="mb-2 hidden md:block">
            {/* UPDATED LINK: /projects */}
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              View all projects
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* --- The Bento Grid --- */}
        <div className="grid gap-6 md:grid-cols-3">
          {featuredProjects.slice(0, 3).map((project, index) => {
            // Logic: Make the first item (index 0) span 2 columns for a "Hero" feel
            const isHero = index === 0; 
            
            return (
              <Link
                key={project.id}
                // UPDATED LINK: /projects/[slug]
                href={`/projects/${project.slug}`}
                className={`group relative isolate flex flex-col overflow-hidden rounded-[2.5rem] bg-slate-100 transition-transform duration-500 hover:-translate-y-1 hover:shadow-2xl dark:bg-[#111] ${
                  isHero ? "md:col-span-2 aspect-[16/9] md:aspect-auto" : "md:col-span-1 aspect-[4/5]"
                }`}
              >
                {/* Image Container */}
                <div className="absolute inset-0 h-full w-full">
                  {/* UPDATED KEY: project.thumbImage */}
                  {project.thumbImage && (
                      <Image
                        src={project.thumbImage}
                        alt={project.title}
                        fill
                        className="h-full w-full object-cover transition-transform duration-700 will-change-transform group-hover:scale-105"
                        sizes={isHero ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
                      />
                  )}
                  {/* Gradient Overlay for text readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-40" />
                </div>

                {/* Floating Glass Content Card */}
                <div className="absolute bottom-4 left-4 right-4 translate-y-2 transform rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:bg-white/20 md:bottom-6 md:left-6 md:right-6">
                  
                  {/* Top Row: Tags (UPDATED KEY: project.tags) */}
                  <div className="mb-3 flex flex-wrap gap-2">
                     {/* Show only first badge on mobile, all on desktop for space */}
                    {project.tags?.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="inline-block rounded-lg bg-white/20 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-white backdrop-blur-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Bottom Row: Title & Action */}
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      {/* UPDATED KEY: project.title */}
                      <h3 className="text-xl font-bold text-white md:text-2xl">
                        {project.title}
                      </h3>
                      {/* UPDATED KEY: project.tagline */}
                      <p className="mt-1 line-clamp-1 text-sm text-white/80">
                        {project.tagline}
                      </p>
                    </div>

                    {/* Arrow Button */}
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-black transition-transform duration-500 group-hover:rotate-45">
                      <ArrowUpRight className="h-5 w-5" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Mobile-only View All Button */}
        <div className="mt-12 text-center md:hidden">
          <Link
            href="/projects"
            className="inline-flex items-center justify-center rounded-full bg-slate-900 px-8 py-4 text-sm font-bold text-white transition hover:bg-slate-800 dark:bg-white dark:text-black"
          >
            Browse all projects
          </Link>
        </div>
      </div>
    </section>
  );
}
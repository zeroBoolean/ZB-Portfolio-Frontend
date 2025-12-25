import { apiClient } from "@/app/lib/api";
import { projects as dummyProjects } from "@/data/projects";
import { Project } from "@/app/types";
import Image from "next/image";
import Link from "next/link";
import { 
  ArrowLeft, 
  ExternalLink, 
  Calendar, 
  Briefcase, 
  Building2, 
  CheckCircle2, 
  Layers, 
  ArrowRight, 
  Star, 
  Zap,
  LayoutGrid
} from "lucide-react";

interface ProjectProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectDetailsPage({ params }: ProjectProps) {
  const { slug } = await params;
  let project: Project | null = null;

  // 1. Try Real Backend
  try {
    const res = await apiClient.getProjectBySlug<Project>(slug);
    if (res?.data) project = res.data;
  } catch (error) {
    console.error("API error", error);
  }

  // 2. Fallback to Dummy (Dev only)
  if (!project && process.env.NODE_ENV === "development") {
    project = dummyProjects.find((p) => p.slug === slug) || null;
  }

  // 3. 404
  if (!project) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 text-slate-900 dark:bg-[#050505] dark:text-white">
        <h1 className="mb-4 text-4xl font-bold">Project Not Found</h1>
        <Link href="/projects" className="rounded-lg bg-slate-900 px-6 py-3 font-bold text-white hover:bg-slate-700 dark:bg-white dark:text-black dark:hover:bg-slate-200">
            Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 selection:bg-indigo-500 selection:text-white pb-32 dark:bg-[#050505] dark:text-slate-200">
      
      {/* =========================================
          1. HERO HEADER
      ========================================= */}
      <section className="relative h-[85vh] w-full overflow-hidden">
        
        {/* Background Image */}
        {project.thumbImage ? (
            <div className="absolute inset-0 z-0">
                <Image 
                    src={project.thumbImage} 
                    alt="" 
                    fill 
                    className="object-cover opacity-90 dark:opacity-60" 
                    priority
                />
                {/* Gradient Fades */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-black/30 dark:from-[#050505] dark:to-black/60" />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-50/80 via-transparent to-transparent dark:from-[#050505]/80" />
            </div>
        ) : (
            <div className="absolute inset-0 bg-slate-200 dark:bg-slate-900" />
        )}

        {/* Hero Content */}
        <div className="absolute inset-0 z-10 flex flex-col justify-between p-6 md:p-12 lg:p-20">
            {/* Top Bar */}
            <div className="flex justify-between items-start">
                <Link href="/projects" className="group flex h-12 w-12 items-center justify-center rounded-xl border border-black/10 bg-white/50 text-slate-900 backdrop-blur-md transition-all hover:bg-white hover:text-black dark:border-white/20 dark:bg-black/20 dark:text-white">
                    <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
                </Link>
                {/* Tags Pills */}
                <div className="flex gap-2">
                    {project.tags?.map((tag, i) => (
                        <span key={i} className="hidden sm:inline-block rounded-lg border border-black/5 bg-white/40 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-900 backdrop-blur-md dark:border-white/10 dark:bg-black/40 dark:text-white">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>

            {/* Bottom Title Area */}
            <div className="max-w-5xl">
                <h1 className="text-6xl font-black tracking-tighter text-slate-900 sm:text-7xl md:text-9xl drop-shadow-sm dark:text-white dark:drop-shadow-2xl">
                    {project.title}
                </h1>
                <p className="mt-6 max-w-2xl text-xl font-medium leading-relaxed text-slate-700 md:text-3xl dark:text-slate-200">
                    {project.tagline}
                </p>
            </div>
        </div>
      </section>


      {/* =========================================
          2. THE "GLASS DOCK" (Floating Meta)
      ========================================= */}
      <div className="relative z-20 mx-auto -mt-20 max-w-7xl px-4">
        <div className="grid grid-cols-1 gap-4 rounded-xl border border-black/5 bg-white/80 p-4 backdrop-blur-xl shadow-xl md:grid-cols-4 md:gap-0 md:divide-x md:divide-slate-200/50 dark:border-white/10 dark:bg-[#111]/80 dark:md:divide-white/10 dark:shadow-2xl">
            
            <div className="p-4 flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400"><Building2 size={20} /></div>
                <div><p className="text-[10px] font-bold uppercase text-slate-500">Client</p><p className="font-bold text-sm text-slate-900 dark:text-white">{project.company}</p></div>
            </div>
            
            <div className="p-4 flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-fuchsia-100 text-fuchsia-600 dark:bg-fuchsia-500/20 dark:text-fuchsia-400"><Briefcase size={20} /></div>
                <div><p className="text-[10px] font-bold uppercase text-slate-500">Role</p><p className="font-bold text-sm text-slate-900 dark:text-white">{project.role}</p></div>
            </div>

            <div className="p-4 flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400"><Calendar size={20} /></div>
                <div><p className="text-[10px] font-bold uppercase text-slate-500">Timeline</p><p className="font-bold text-sm text-slate-900 dark:text-white">{project.timeline}</p></div>
            </div>

            <div className="p-4 flex items-center justify-center">
                 {project.links && project.links[0] ? (
                    <a href={project.links[0].url} target="_blank" className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 py-3 text-sm font-bold text-white transition-transform hover:scale-[1.02] dark:bg-white dark:text-black">
                        Visit Live <ExternalLink size={16} />
                    </a>
                 ) : (
                    <span className="text-sm font-bold text-slate-400 dark:text-slate-500">Internal Project</span>
                 )}
            </div>
        </div>
      </div>


      {/* =========================================
          3. CONTENT GRID
      ========================================= */}
      <div className="mx-auto max-w-7xl px-6 pt-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          
          {/* --- LEFT: MAIN NARRATIVE (Span 8) --- */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            
            {/* Overview Box */}
            <div className="rounded-xl border border-slate-200 bg-white p-8 md:p-10 dark:border-white/10 dark:bg-[#111]">
                <h3 className="mb-6 text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Star className="text-yellow-500 fill-yellow-500" size={20}/> Overview
                </h3>
                <div className="prose prose-lg max-w-none text-slate-600 dark:prose-invert dark:text-slate-400">
                    <p>{project.overview || project.description}</p>
                </div>
            </div>

            {/* Challenge & Solution */}
            <div className="grid md:grid-cols-2 gap-8">
                 {project.challenge && (
                    <div className="rounded-xl border border-slate-200 bg-white p-8 transition-colors hover:border-slate-300 dark:border-white/10 dark:bg-[#111] dark:hover:border-white/20">
                        <div className="mb-4 inline-flex rounded-lg bg-red-100 p-3 text-red-600 dark:bg-red-500/10 dark:text-red-500"><Layers size={24} /></div>
                        <h4 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">The Challenge</h4>
                        <p className="text-slate-600 leading-relaxed dark:text-slate-400">{project.challenge}</p>
                    </div>
                 )}
                 {project.solution && (
                    <div className="rounded-xl border border-slate-200 bg-white p-8 transition-colors hover:border-slate-300 dark:border-white/10 dark:bg-[#111] dark:hover:border-white/20">
                        <div className="mb-4 inline-flex rounded-lg bg-emerald-100 p-3 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-500"><CheckCircle2 size={24} /></div>
                        <h4 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">The Solution</h4>
                        <p className="text-slate-600 leading-relaxed dark:text-slate-400">{project.solution}</p>
                    </div>
                 )}
            </div>

            {/* Gallery (Mosaic) */}
            {project.imageGallery && project.imageGallery.length > 0 && (
                <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-[#111]">
                    <div className="grid gap-6">
                        {project.imageGallery.map((img, i) => (
                            <div key={img.id} className="relative overflow-hidden rounded-lg border border-slate-100 bg-slate-50 dark:border-white/5 dark:bg-black">
                                <Image 
                                    src={img.url} 
                                    width={1200} height={800} 
                                    alt="" 
                                    className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute bottom-4 left-4 rounded-md bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase text-slate-900 backdrop-blur-md dark:bg-black/80 dark:text-white">
                                    {img.deviceType}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
          </div>


          {/* --- RIGHT: STATS & FEATURES (Span 4 - STICKY) --- */}
          <div className="lg:col-span-4 lg:sticky lg:top-8 flex flex-col gap-6 h-fit">
             
             {/* Key Stats (High Impact) */}
             {project.results && (
                <div className="rounded-xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-fuchsia-50 p-8 shadow-sm dark:border-white/10 dark:from-[#1A1A1A] dark:to-[#111]">
                    <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 flex items-center gap-2">
                        <Zap size={16} /> Impact
                    </h3>
                    <div className="space-y-6">
                        {project.results.map((res) => (
                            <div key={res.id}>
                                <div className="text-4xl font-black text-slate-900 dark:text-white">{res.resultValue}</div>
                                <div className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">{res.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
             )}

             {/* Features List */}
             {project.features && (
                <div className="rounded-xl border border-slate-200 bg-white p-8 dark:border-white/10 dark:bg-[#111]">
                    <h3 className="mb-6 text-xl font-bold text-slate-900 dark:text-white">Features</h3>
                    <ul className="space-y-4">
                        {project.features.map((feat, i) => (
                            <li key={i} className="flex items-start gap-3 text-slate-600 dark:text-slate-300">
                                <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500 dark:bg-white" />
                                <span className="text-sm">{feat}</span>
                            </li>
                        ))}
                    </ul>
                </div>
             )}

             {/* Next Project Teaser */}
             <div className="rounded-xl bg-slate-900 p-8 text-white dark:bg-white dark:text-black">
                <h4 className="text-2xl font-black">Next Project</h4>
                <p className="mt-2 text-sm text-slate-400 dark:text-slate-600">Explore more of our selected works.</p>
                <Link href="/projects" className="mt-6 flex w-full items-center justify-between rounded-lg bg-white px-5 py-3 text-sm font-bold text-black transition-colors hover:bg-slate-200 dark:bg-black dark:text-white dark:hover:bg-slate-800">
                    See All Work <ArrowRight size={16} />
                </Link>
             </div>

          </div>

        </div>
      </div>
    </main>
  );
}
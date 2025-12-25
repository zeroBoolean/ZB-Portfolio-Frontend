"use client";

import { apiClient } from "@/app/lib/api";
import { projects as dummyProjects } from "@/data/projects";
import { Project } from "@/app/types";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Sparkles,
  Search,
  LayoutGrid,
  SlidersHorizontal,
  Flame,
  Clock,
} from "lucide-react";
import React, { useState, useEffect } from "react";

// =========================================
// ASSET: PREMIUM GRID BACKGROUND
// =========================================
const GridPattern = () => (
  <div className="fixed inset-0 z-0 pointer-events-none">
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:40px_40px]"></div>
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#FDFDFD_100%)] dark:bg-[radial-gradient(circle_at_center,transparent_30%,#020202_100%)]"></div>
  </div>
);

// =========================================
// COMPONENT: STATUS BADGE (New / Featured)
// =========================================
const StatusBadge = ({ type }: { type: "new" | "featured" }) => {
  if (type === "new") {
    return (
      <div className="flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-600 backdrop-blur-md dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-400">
        <Clock size={10} className="stroke-[3px]" /> New
      </div>
    );
  }
  return (
    <div className="flex items-center gap-1.5 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-600 backdrop-blur-md dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-400">
      <Flame size={10} className="stroke-[3px]" /> Featured
    </div>
  );
};

// =========================================
// COMPONENT: PROJECT CARD (Polished)
// =========================================
const ProjectCard = ({
  project,
  index,
}: {
  project: Project;
  index: number;
}) => {
  // Mock logic for badges (You can replace this with real data fields like project.isNew)
  const isNew = index === 0;
  const isFeatured = index === 1;

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col gap-5"
    >
      {/* --- IMAGE FRAME --- */}
      <div className="relative w-full overflow-hidden rounded-[2rem] border border-black/5 bg-slate-100 shadow-sm transition-all duration-700 hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/10 dark:border-white/10 dark:bg-[#111] dark:group-hover:shadow-purple-900/20">
        {/* Fixed Aspect Ratio [4/3] */}
        <div className="relative aspect-[4/3] w-full">
          {project.thumbImage ? (
            <Image
              src={project.thumbImage}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-1000 will-change-transform group-hover:scale-110"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-slate-50 dark:bg-[#151515]">
              <LayoutGrid
                className="text-slate-300 dark:text-white/10"
                size={48}
              />
            </div>
          )}

          {/* Darken Overlay on Hover */}
          <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/20"></div>

          {/* --- STATUS BADGES (Top Left) --- */}
          <div className="absolute left-4 top-4 z-20 flex gap-2">
            {isNew && <StatusBadge type="new" />}
            {isFeatured && <StatusBadge type="featured" />}
          </div>

          {/* --- ACTION BUTTON (Bottom Right) --- */}
          <div className="absolute bottom-4 right-4 z-20 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-lg dark:bg-black dark:text-white">
              <ArrowUpRight size={18} />
            </div>
          </div>
        </div>
      </div>

      {/* --- CONTENT INFO --- */}
      <div className="flex flex-col gap-3 px-1">
        {/* Title & Tagline */}
        <div>
          <h3 className="text-xl font-bold text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
            {project.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
            {project.tagline}
          </p>
        </div>

        {/* Tags / Tech Stack Row */}
        <div className="mt-1 flex flex-wrap gap-2">
          {project.tags?.slice(0, 3).map((tag, i) => (
            <span
              key={i}
              className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400"
            >
              {tag}
            </span>
          ))}
          {(project.tags?.length || 0) > 3 && (
            <span className="text-[10px] font-bold text-slate-400 self-center">
              +{(project.tags?.length || 0) - 3}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};

// =========================================
// MAIN PAGE
// =========================================
export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);

  // State for Filters
  const [activeFilter, setActiveFilter] = useState("All Work");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  // 1. Fetch Data
  useEffect(() => {
    const fetchData = async () => {
      try {
        // const res = await apiClient.getProjects<Project[]>();
        // setProjects(res?.data || []);
        setProjects(dummyProjects);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // 2. Filter Logic (Combines Category + Search)
  const categories = ["All Work", "Web", "Mobile", "Branding"];

  const filteredProjects = projects.filter((project) => {
    // A. Check Category
    const matchesCategory =
      activeFilter === "All Work" ||
      project.tags?.some((tag) =>
        tag.toLowerCase().includes(activeFilter.toLowerCase())
      );

    // B. Check Search
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch =
      project.title.toLowerCase().includes(searchLower) ||
      project.tagline.toLowerCase().includes(searchLower) ||
      project.company?.toLowerCase().includes(searchLower);

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-slate-900 selection:bg-purple-500/20 selection:text-purple-900 dark:bg-[#020202] dark:text-slate-200 dark:selection:text-white">
      <GridPattern />

      {/* =========================================
          1. HERO HEADER
      ========================================= */}
      <section className="relative z-10 pt-32 pb-12">
        <div className="mx-auto max-w-[1600px] px-6 text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-black/5 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-slate-500 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
            <Sparkles size={12} className="text-amber-500" /> Curated Portfolio
          </div>
          <h1 className="text-7xl font-black tracking-tighter text-slate-900 md:text-[9rem] leading-[0.85] dark:text-white">
            SELECTED
            <br />
            <span className="text-slate-300 dark:text-[#222]">WORKS</span>
          </h1>
        </div>
      </section>

      {/* =========================================
          2. STICKY FILTER BAR + SEARCH
      ========================================= */}
      <div className="sticky top-6 z-40 mx-auto mb-20 w-full max-w-fit px-4">
        <div className="flex flex-col md:flex-row items-center gap-2 rounded-2xl border border-black/5 bg-white/80 p-2 shadow-xl shadow-black/5 backdrop-blur-xl dark:border-white/10 dark:bg-[#111]/80 dark:shadow-black/50">
          {/* Categories */}
          <div className="flex items-center gap-1">
            {categories.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-xl px-5 py-2.5 text-xs font-bold uppercase tracking-wide transition-all duration-300 ${
                  activeFilter === filter
                    ? "bg-slate-900 text-white shadow-md dark:bg-white dark:text-black"
                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="hidden md:block mx-2 h-6 w-px bg-slate-200 dark:bg-white/10"></div>

          {/* Search Input */}
          <div className="relative w-full md:w-64">
            <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              <Search size={14} />
            </div>
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-4 text-xs font-bold uppercase tracking-wider text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:bg-black"
            />
          </div>
        </div>
      </div>

      {/* =========================================
          3. UNIFORM CINEMATIC GRID
      ========================================= */}
      <section className="relative z-10 mx-auto max-w-[1600px] px-6 pb-40">
        {loading ? (
          <div className="flex h-64 w-full items-center justify-center text-slate-400">
            Loading works...
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.slug || index}
                project={project}
                index={index}
              />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredProjects.length === 0 && (
          <div className="flex h-96 w-full flex-col items-center justify-center rounded-[2rem] border border-dashed border-slate-300 bg-slate-50 text-center dark:border-white/10 dark:bg-white/5">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-400 dark:bg-white/10">
              <SlidersHorizontal size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              No projects found
            </h3>
            <p className="mt-2 text-slate-500 dark:text-slate-400">
              No results for "{searchQuery}" in {activeFilter}.
            </p>
            <button
              onClick={() => {
                setActiveFilter("All Work");
                setSearchQuery("");
              }}
              className="mt-6 font-bold text-indigo-600 hover:underline dark:text-indigo-400"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

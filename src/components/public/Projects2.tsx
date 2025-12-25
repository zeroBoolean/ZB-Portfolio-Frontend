"use client";

import { Project } from "@/app/types/index.js";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";

interface ProjectsProps {
  projects: Project[];
}

export const Projects = ({ projects }: ProjectsProps) => {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 6);

  return (
    <section id="projects" className="py-20">
      <div className="container-custom">
        <div className="text-center mb-12">
          <div className="inline-block bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary-400 font-semibold px-4 py-1 rounded-full mb-4 text-sm">
            Portfolio
          </div>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Showcasing our best work and successful collaborations
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <div key={project.id} className="card group">
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={project.imageUrl}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Category */}
                <div className="text-sm text-primary dark:text-primary-400 font-semibold mb-2">
                  {project.category}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="bg-gray-100 dark:bg-dark-bg text-gray-700 dark:text-gray-300 text-xs px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary dark:text-primary-400 hover:text-primary-600 dark:hover:text-primary-300 flex items-center gap-1 text-sm font-medium"
                    >
                      <ExternalLink size={16} /> Live Demo
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary dark:text-primary-400 hover:text-primary-600 dark:hover:text-primary-300 flex items-center gap-1 text-sm font-medium"
                    >
                      <Github size={16} /> Code
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

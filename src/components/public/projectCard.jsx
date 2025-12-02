"use client";

import Link from "next/link";

export default function ProjectCard({ project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block rounded-xl border bg-white p-4 shadow-sm hover:shadow-md transition"
    >
      <div className="aspect-video w-full overflow-hidden rounded-lg bg-gray-100">
        {project.thumbImage ? (
          <img
            src={project.thumbImage}
            alt={project.title}
            className="h-full w-full object-cover group-hover:scale-105 transition"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-400">
            No Image
          </div>
        )}
      </div>

      <h3 className="mt-4 text-lg font-semibold text-gray-900">
        {project.title}
      </h3>

      <p className="mt-1 text-sm text-gray-600 line-clamp-2">
        {project.description}
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        {project.tags?.map((t, i) => (
          <span
            key={i}
            className="text-xs bg-gray-200 px-2 py-1 rounded-md text-gray-700"
          >
            {t}
          </span>
        ))}
      </div>
    </Link>
  );
}

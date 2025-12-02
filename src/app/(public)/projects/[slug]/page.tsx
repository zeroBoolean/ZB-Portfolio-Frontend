import { apiClient } from "@/app/lib/api";
import { Project, ProjectImage, ProjectLink, ProjectResult } from "@/app/types";
import Image from "next/image";
interface ProjectProps {
  params: { slug: string };
}

export default async function ProjectDetailsPage({ params }: ProjectProps) {
  const { slug } = await params;

  const res = await apiClient.getProjectBySlug<Project>(slug);
  console.log("DETAILS RESPONSE →", res);

  // res.data should be: [ { projectObject } ]

  const project: Project | null = res?.data ?? null;
  if (!project) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-20">
        <p className="text-gray-500 text-center">Project not found.</p>
      </div>
    );
  }

  return (
    <main className="max-w-5xl mx-auto px-6 py-16 space-y-12">
      {/* HEADER */}
      <section>
        <h1 className="text-4xl font-bold text-gray-100">{project.title}</h1>
        <p className="mt-2 text-lg text-gray-600">{project.tagline}</p>

        {/* META INFO */}
        <div className="mt-6 flex flex-wrap gap-4 text-sm text-gray-700">
          <span className="px-3 py-1 bg-gray-100 rounded-md">
            <strong>Company:</strong> {project.company}
          </span>
          <span className="px-3 py-1 bg-gray-100 rounded-md">
            <strong>Timeline:</strong> {project.timeline}
          </span>
          <span className="px-3 py-1 bg-gray-100 rounded-md">
            <strong>Role:</strong> {project.role}
          </span>
        </div>

        {/* THUMB IMAGE */}
        {project.thumbImage && (
          <div className="mt-8 overflow-hidden rounded-2xl shadow">
            <Image
              width={1200}
              height={600}
              src={project.thumbImage}
              alt={project.title}
              className="w-full h-auto object-cover"
            />
          </div>
        )}

        {/* TAGS */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags?.map((tag: string, idx: number) => (
            <span
              key={idx}
              className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded-md"
            >
              {tag}
            </span>
          ))}
        </div>
      </section>

      {/* DESCRIPTION */}
      <section>
        <h2 className="text-2xl font-semibold mb-2">Description</h2>
        <p className="text-gray-700 whitespace-pre-line">
          {project.description}
        </p>
      </section>

      {/* OVERVIEW */}
      {project.overview && (
        <section>
          <h2 className="text-2xl font-semibold mb-2">Overview</h2>
          <p className="text-gray-700">{project.overview}</p>
        </section>
      )}

      {/* CHALLENGE */}
      {project.challenge && (
        <section>
          <h2 className="text-2xl font-semibold mb-2">Challenge</h2>
          <p className="text-gray-700">{project.challenge}</p>
        </section>
      )}

      {/* SOLUTION */}
      {project.solution && (
        <section>
          <h2 className="text-2xl font-semibold mb-2">Solution</h2>
          <p className="text-gray-700">{project.solution}</p>
        </section>
      )}

      {/* FEATURES */}
      {Array.isArray(project.features) && project.features.length > 0 && (
        <section>
          <h2 className="text-2xl font-semibold mb-2">Features</h2>
          <ul className="list-disc ml-6 space-y-1 text-gray-700">
            {project.features.map((f: string, idx: number) => (
              <li key={idx}>{f}</li>
            ))}
          </ul>
        </section>
      )}

      {/* RESULTS */}
      {Array.isArray(project.results) && project.results.length > 0 && (
        <section>
          <h2 className="text-2xl font-semibold mb-4">Results</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {project.results.map((res: ProjectResult) => (
              <div key={res.id} className="p-4 border rounded-xl bg-gray-50">
                <p className="text-sm text-gray-500">{res.label}</p>
                <p className="text-xl font-semibold text-gray-900">
                  {res.resultValue}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* LINKS */}
      {Array.isArray(project.links) && project.links.length > 0 && (
        <section>
          <h2 className="text-2xl font-semibold mb-4">Links</h2>
          <ul className="space-y-2">
            {project.links.map((res: ProjectLink) => (
              <li key={res.id}>
                <a
                  href={res.url}
                  target="_blank"
                  className="text-blue-600 hover:underline"
                >
                  {res.type} →
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* IMAGE GALLERY */}
      {Array.isArray(project.imageGallery) &&
        project.imageGallery.length > 0 && (
          <section>
            <h2 className="text-2xl font-semibold mb-4">Gallery</h2>

            <div className="grid gap-6 sm:grid-cols-2">
              {project.imageGallery.map((item: ProjectImage) => (
                <div
                  key={item.id}
                  className="rounded-xl overflow-hidden border"
                >
                  <Image
                    width={1000}
                    height={1000}
                    src={item.url}
                    alt={item.deviceType}
                    className="w-full object-cover"
                  />
                  <div className="p-2 text-xs text-gray-500 capitalize">
                    {item.deviceType}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
    </main>
  );
}

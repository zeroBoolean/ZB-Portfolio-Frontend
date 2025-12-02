import { apiClient } from "@/app/lib/api";
import ProjectCard from "./projectCard";

export default async function ProjectSection() {
  const res = await apiClient.getProjects();

  const projects = res?.data?.success
    ? res.data.data
    : Array.isArray(res.data)
    ? res.data
    : [];
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Latest Projects</h1>

      {projects.length === 0 && (
        <p className="text-gray-500">No projects found.</p>
      )}

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}

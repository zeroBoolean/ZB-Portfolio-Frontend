"use client";

import { apiClient } from "@/app/lib/api";
import ProjectForm from "@/components/admin/ProjectForm";
import { Edit, Plus, Trash2 } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // -------------------------------
  // FETCH PROJECTS (STABLE)
  // -------------------------------
  const fetchProjects = useCallback(async () => {
    setIsLoading(true);

    try {
      const response = await apiClient.getProjects();
      console.log("GET PROJECTS =>", response);
      console.log("FULL PROJECT RESPONSE:", JSON.stringify(response, null, 2));

      if (response?.success) {
        setProjects(response.data || []);
      }
    } catch (error) {
      console.error("Failed to fetch projects:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // -------------------------------
  // FETCH CATEGORIES (STATIC FOR NOW)
  // -------------------------------
  const fetchCategories = useCallback(() => {
    setCategories([
      { slug: "web-apps", name: "Web Applications" },
      { slug: "mobile-apps", name: "Mobile Applications" },
      { slug: "ui-ux", name: "UI/UX Design" },
    ]);
  }, []);

  // -------------------------------
  // INITIAL DATA LOAD
  // -------------------------------
  useEffect(() => {
    fetchProjects();
    fetchCategories();
  }, [fetchProjects, fetchCategories]);

  // -------------------------------
  // CRUD HANDLERS
  // -------------------------------
  const handleAddNew = () => {
    setEditingProject(null);
    setIsModalOpen(true);
  };

  const handleEdit = (project: any) => {
    setEditingProject(project);
    setIsModalOpen(true);
  };

  const handleDelete = async (slug: string) => {
    if (!confirm("Are you sure you want to delete this project?")) return;

    const response = await apiClient.deleteProject(slug);

    if (response.success) {
      fetchProjects();
    } else {
      alert(response.error?.message || "Failed to delete project");
    }
  };

  const handleSuccess = () => {
    setIsModalOpen(false);
    setEditingProject(null);
    fetchProjects();
  };

  // -------------------------------
  // LOADING UI
  // -------------------------------
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-(--color-input-border)"></div>
      </div>
    );
  }

  // -------------------------------
  // UI
  // -------------------------------
  return (
    <div className="container mx-auto px-6 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-teal-950 ">Projects</h1>

        <button
          onClick={handleAddNew}
          className="flex items-center gap-2 px-4 py-2 bg-teal-950 text-slate-200 rounded-md hover:bg-teal-900"
        >
          <Plus className="w-5 h-5" />
          Add New Project
        </button>
      </div>

      <div className="bg-white  rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-red-950 ">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium">Title</th>
              <th className="px-6 py-3 text-left text-xs font-medium">
                Category
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium">Tags</th>
              <th className="px-6 py-3 text-right text-xs font-medium">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-600 bg-red-900 ">
            {projects.map((project) => (
              <tr key={project.id}>
                <td className="px-6 py-4">{project.title}</td>
                <td className="px-6 py-4">{project.category}</td>
                <td className="px-6 py-4">{project.tags?.join(", ")}</td>

                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => handleEdit(project)}
                    className="text-blue-400  mr-4"
                  >
                    <Edit className="w-5 h-5" />
                  </button>

                  <button
                    onClick={() => handleDelete(project.slug)}
                    className="text-red-400 "
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <ProjectForm
          project={editingProject}
          onSuccess={handleSuccess}
          onCancel={() => setIsModalOpen(false)}
          categories={categories}
        />
      )}
    </div>
  );
}

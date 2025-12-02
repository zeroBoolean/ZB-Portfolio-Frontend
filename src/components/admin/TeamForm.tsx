"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import api from '@/app/lib/api'
import { X } from "lucide-react";

const teamSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  role: z.string().min(2, "Role is required"),
  bio: z.string().min(10, "Bio must be at least 10 characters"),
  imageUrl: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  socialLinks: z
    .object({
      linkedin: z.string().url().optional().or(z.literal("")),
      github: z.string().url().optional().or(z.literal("")),
      twitter: z.string().url().optional().or(z.literal("")),
    })
    .optional(),
});

type TeamFormData = z.infer<typeof teamSchema>;

interface TeamFormProps {
  member?: any;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function TeamForm({
  member,
  onSuccess,
  onCancel,
}: TeamFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TeamFormData>({
    resolver: zodResolver(teamSchema),
    defaultValues: member || undefined,
  });

  const onSubmit = async (data: TeamFormData) => {
    setLoading(true);
    setError("");

    try {
      if (member) {
        await api.put(`/team/${member._id}`, data);
      } else {
        await api.post("/team", data);
      }

      onSuccess();
    } catch (err: any) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-[--color-dark-card] rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-[--color-dark-border]">
          <h2 className="text-2xl font-bold">
            {member ? "Edit Team Member" : "Add Team Member"}
          </h2>
          <button
            onClick={onCancel}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-3 rounded-lg">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">Name *</label>
            <input
              {...register("name")}
              className="input-field"
              placeholder="John Doe"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Role *</label>
            <input
              {...register("role")}
              className="input-field"
              placeholder="Full Stack Developer"
            />
            {errors.role && (
              <p className="text-red-500 text-sm mt-1">{errors.role.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Bio *</label>
            <textarea
              {...register("bio")}
              rows={4}
              className="textarea-field"
              placeholder="Brief bio"
            />
            {errors.bio && (
              <p className="text-red-500 text-sm mt-1">{errors.bio.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Image URL</label>
            <input
              {...register("imageUrl")}
              className="input-field"
              placeholder="https://example.com/photo.jpg"
            />
          </div>

          <div className="space-y-3">
            <h3 className="font-medium">Social Links (Optional)</h3>

            <div>
              <label className="block text-sm mb-2">LinkedIn</label>
              <input
                {...register("socialLinks.linkedin")}
                className="input-field"
                placeholder="https://linkedin.com/in/..."
              />
            </div>

            <div>
              <label className="block text-sm mb-2">GitHub</label>
              <input
                {...register("socialLinks.github")}
                className="input-field"
                placeholder="https://github.com/..."
              />
            </div>

            <div>
              <label className="block text-sm mb-2">Twitter</label>
              <input
                {...register("socialLinks.twitter")}
                className="input-field"
                placeholder="https://twitter.com/..."
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex-1"
            >
              {loading ? "Saving..." : member ? "Update Member" : "Add Member"}
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

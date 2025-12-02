"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2, Upload, X } from "lucide-react";
import React, { useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";

import { apiClient } from "@/app/lib/api";
import {
  projectFormSchema,
  ProjectFormValues,
} from "@/app/lib/validations/project.validation";

interface ProjectFormProps {
  project?: any;
  onSuccess: () => void;
  onCancel: () => void;
  categories: Array<{ slug: string; name: string }>;
}

export default function ProjectForm({
  project,
  onSuccess,
  onCancel,
  categories,
}: ProjectFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [thumbPreview, setThumbPreview] = useState<string | null>(
    project?.thumbImage || null
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    control,
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: project
      ? {
          ...project,
          thumbImage: null,
          desktopImages: [],
          tabletImages: [],
          mobileImages: [],
        }
      : {
          title: "",
          slug: "",
          description: "",
          category: categories[0]?.slug || "",
          tags: [],
          tagline: "",
          company: "",
          timeline: "",
          role: "",
          overview: "",
          challenge: "",
          solution: "",
          features: [],
          results: [],
          links: [],
          thumbImage: null,
          desktopImages: [],
          tabletImages: [],
          mobileImages: [],
        },
  });
  const { fields, append, remove } = useFieldArray({
    control,
    name: "links",
  });
  console.log(errors);

  const watchedTitle = watch("title");
  const watchedFeatures = watch("features");
  const watchedResults = watch("results");
  const watchedLinks = watch("links");
  const watchedTags = watch("tags");

  // ----------------------------------------------------
  // Thumbnail Upload
  // ----------------------------------------------------
  const handleThumbImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setValue("thumbImage", file);
      const reader = new FileReader();
      reader.onloadend = () => setThumbPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  // ----------------------------------------------------
  // Slug Generation
  // ----------------------------------------------------
  const generateSlug = () => {
    const slug = watchedTitle
      ?.toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    setValue("slug", slug || "");
  };

  // ----------------------------------------------------
  // Features CRUD
  // ----------------------------------------------------
  const addFeature = () => setValue("features", [...watchedFeatures, ""]);
  const updateFeature = (index: number, value: string) => {
    const updated = [...watchedFeatures];
    updated[index] = value;
    setValue("features", updated);
  };
  const removeFeature = (index: number) => {
    setValue(
      "features",
      watchedFeatures.filter((_, i) => i !== index)
    );
  };

  // ----------------------------------------------------
  // Results CRUD
  // ----------------------------------------------------
  const addResult = () =>
    setValue("results", [...watchedResults, { resultValue: "", label: "" }]);
  const updateResult = (
    index: number,
    field: "resultValue" | "label",
    value: string
  ) => {
    const updated = [...watchedResults];
    updated[index][field] = value;
    setValue("results", updated);
  };
  const removeResult = (index: number) => {
    setValue(
      "results",
      watchedResults.filter((_, i) => i !== index)
    );
  };

  // ----------------------------------------------------
  // Links CRUD
  // ----------------------------------------------------
  const addLink = () =>
    setValue("links", [...watchedLinks, { type: "liveDemo", url: "" }]);

  function updateLink(index: number, field: "url" | "type", value: any) {
    const updated = [...watchedLinks];
    updated[index][field] = value;
    setValue("links", updated);
  }

  const removeLink = (index: number) => {
    setValue(
      "links",
      watchedLinks.filter((_, i) => i !== index)
    );
  };

  // ----------------------------------------------------
  // Tags
  // ----------------------------------------------------
  const [tagInput, setTagInput] = useState("");
  const addTag = () => {
    if (tagInput.trim() && !watchedTags.includes(tagInput.trim())) {
      setValue("tags", [...watchedTags, tagInput.trim()]);
      setTagInput("");
    }
  };
  const removeTag = (tag: string) => {
    setValue(
      "tags",
      watchedTags.filter((t) => t !== tag)
    );
  };

  // ----------------------------------------------------
  // Gallery Images
  // ----------------------------------------------------
  const [desktopImages, setDesktopImages] = useState<File[]>([]);
  const [tabletImages, setTabletImages] = useState<File[]>([]);
  const [mobileImages, setMobileImages] = useState<File[]>([]);

  const handleGalleryImageChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "desktop" | "tablet" | "mobile"
  ) => {
    const files = Array.from(e.target.files || []);

    if (type === "desktop") {
      const updated = [...desktopImages, ...files];
      setDesktopImages(updated);
      setValue("desktopImages", updated);
    } else if (type === "tablet") {
      const updated = [...tabletImages, ...files];
      setTabletImages(updated);
      setValue("tabletImages", updated);
    } else {
      const updated = [...mobileImages, ...files];
      setMobileImages(updated);
      setValue("mobileImages", updated);
    }
  };

  const removeGalleryImage = (
    index: number,
    type: "desktop" | "tablet" | "mobile"
  ) => {
    if (type === "desktop") {
      const updated = desktopImages.filter((_, i) => i !== index);
      setDesktopImages(updated);
      setValue("desktopImages", updated);
    } else if (type === "tablet") {
      const updated = tabletImages.filter((_, i) => i !== index);
      setTabletImages(updated);
      setValue("tabletImages", updated);
    } else {
      const updated = mobileImages.filter((_, i) => i !== index);
      setMobileImages(updated);
      setValue("mobileImages", updated);
    }
  };

  // ----------------------------------------------------
  // Submit
  // ----------------------------------------------------
  const onSubmit = async (data: ProjectFormValues) => {
    setIsSubmitting(true);

    try {
      const formData = new FormData();

      // Simple string fields
      formData.append("slug", data.slug);
      formData.append("title", data.title);
      formData.append("description", data.description);
      formData.append("category", data.category);
      formData.append("tagline", data.tagline);
      formData.append("company", data.company);
      formData.append("timeline", data.timeline);
      formData.append("role", data.role);
      formData.append("overview", data.overview);
      formData.append("challenge", data.challenge);
      formData.append("solution", data.solution);

      // Arrays (convert to JSON)
      formData.append("tags", JSON.stringify(data.tags));
      formData.append("features", JSON.stringify(data.features));
      formData.append("results", JSON.stringify(data.results));
      formData.append("links", JSON.stringify(data.links));

      // REAL FILES (not base64)
      if (data.thumbImage instanceof File) {
        formData.append("thumbImage", data.thumbImage);
      }

      desktopImages.forEach((file) => formData.append("desktopImages", file));

      tabletImages.forEach((file) => formData.append("tabletImages", file));

      mobileImages.forEach((file) => formData.append("mobileImages", file));

      // API CALL
      const response = project
        ? await apiClient.updateProject(project.slug, formData)
        : await apiClient.createProject(formData);

      if (response.success) {
        onSuccess();
      } else {
        alert(response.error?.message || "Failed to save project");
      }
    } catch (err) {
      console.error(err);
      alert("Error saving project.");
    } finally {
      setIsSubmitting(false);
    }
    console.log("Submitting...", data);
  };

  // ----------------------------------------------------
  // RENDER
  // ----------------------------------------------------
  return (
    <div className="fixed inset-0 bg-teal-950/70 z-50 flex justify-center items-start py-10 overflow-y-auto">
      <div className="bg-teal-950  w-full max-w-6xl rounded-lg shadow-2xl m-4">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-teal-800 ">
          <h2 className="text-2xl font-bold text-slate-200 ">
            {project ? "Edit Project" : "Add New Project"}
          </h2>
          <button
            onClick={onCancel}
            className="text-slate-400 hover:text-slate-200  "
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* FORM CONTENT */}
        {/* Your form continues here... */}
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-8">
          {/* Basic Information */}
          <section className="space-y-4">
            <h3 className="text-xl font-semibold text-slate-200  border-b pb-2">
              Basic Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-slate-400  mb-1">
                  Project Title *
                </label>
                <input
                  type="text"
                  {...register("title")}
                  className="w-full px-4 py-2 border border-teal-800  rounded-md bg-teal-950  text-slate-200  focus:ring-2 focus:ring-teal-950 focus:border-transparent"
                  placeholder="Enter project title"
                />
                {errors.title && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.title.message}
                  </p>
                )}
              </div>

              {/* Slug */}
              <div>
                <label className="block text-sm font-medium text-slate-400  mb-1">
                  Slug *
                  <button
                    type="button"
                    onClick={generateSlug}
                    className="ml-2 text-xs text-(--color-btn-bg) hover:text-btn-bg-hover"
                  >
                    Generate from title
                  </button>
                </label>
                <input
                  type="text"
                  {...register("slug")}
                  className="w-full px-4 py-2 border border-teal-800  rounded-md bg-teal-950  text-slate-200  focus:ring-2 focus:ring-teal-950 focus:border-transparent"
                  placeholder="project-slug"
                />
                {errors.slug && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.slug.message}
                  </p>
                )}
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-slate-400  mb-1">
                  Category *
                </label>
                <select
                  {...register("category")}
                  className="w-full px-4 py-2 border border-teal-800  rounded-md bg-teal-950  text-slate-200  focus:ring-2 focus:ring-teal-950 focus:border-transparent"
                >
                  {categories.map((cat) => (
                    <option key={cat.slug} value={cat.slug}>
                      {cat.name}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.category.message}
                  </p>
                )}
              </div>

              {/* Thumbnail Image */}
              {/* Thumbnail Upload */}
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">
                  Thumbnail
                </label>
                <div className="flex items-center gap-4">
                  <label className="cursor-pointer">
                    <div className="px-4 py-2 border border-teal-800 rounded-md bg-teal-950 flex items-center gap-2">
                      <Upload className="w-4 h-4" />
                      <span>Choose File</span>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleThumbImageChange}
                      className="hidden"
                    />
                  </label>
                  {thumbPreview && (
                    <div className="w-16 h-16 border rounded overflow-hidden">
                      <img
                        src={thumbPreview}
                        alt="Thumbnail preview"
                        className="object-cover w-full h-full"
                      />
                    </div>
                  )}
                </div>
                {errors.thumbImage && (
                  <p className="text-red-500 text-xs">
                    {errors.thumbImage.message as string}
                  </p>
                )}
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-slate-400  mb-1">
                Short Description *
              </label>
              <textarea
                {...register("description")}
                rows={3}
                className="w-full px-4 py-2 border border-teal-800  rounded-md bg-teal-950  text-slate-200  focus:ring-2 focus:ring-teal-950 focus:border-transparent"
                placeholder="Brief project description"
              />
              {errors.description && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.description.message}
                </p>
              )}
            </div>

            {/* Tags */}
            <div>
              <label className="block text-sm font-medium text-slate-400  mb-1">
                Tags *
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={(e) =>
                    e.key === "Enter" && (e.preventDefault(), addTag())
                  }
                  className="flex-1 px-4 py-2 border border-teal-900  rounded-md bg-teal-950  text-slate-200  focus:ring-2 focus:ring-teal-950 focus:border-transparent"
                  placeholder="Add a tag"
                />
                <button
                  type="button"
                  onClick={addTag}
                  className="px-4 py-2 
                  text-slate-200 bg-teal-950   rounded-md hover:bg-teal-900 flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {watchedTags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100  text-teal-950  rounded-full text-sm"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      className="hover:text-red-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
              {errors.tags && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.tags.message}
                </p>
              )}
            </div>
          </section>

          {/* Project Details */}
          <section className="space-y-4">
            <h3 className="text-xl font-semibold text-slate-200  border-b pb-2">
              Project Details
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-400  mb-1">
                  Tagline *
                </label>
                <input
                  type="text"
                  {...register("tagline")}
                  className="w-full px-4 py-2 border border-teal-800  rounded-md bg-teal-950 text-slate-200  focus:ring-2 focus:ring-teal-950 focus:border-transparent"
                  placeholder="Project tagline"
                />
                {errors.tagline && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.tagline.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400  mb-1">
                  Company *
                </label>
                <input
                  type="text"
                  {...register("company")}
                  className="w-full px-4 py-2 border border-teal-800  rounded-md bg-teal-950  text-slate-200  focus:ring-2 focus:ring-teal-950 focus:border-transparent"
                  placeholder="Company name"
                />
                {errors.company && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.company.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400  mb-1">
                  Timeline *
                </label>
                <input
                  type="text"
                  {...register("timeline")}
                  className="w-full px-4 py-2 border border-teal-800  rounded-md bg-teal-950  text-slate-200  focus:ring-2 focus:ring-teal-950 focus:border-transparent"
                  placeholder="e.g., 6 months"
                />
                {errors.timeline && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.timeline.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400  mb-1">
                  Role *
                </label>
                <input
                  type="text"
                  {...register("role")}
                  className="w-full px-4 py-2 border border-teal-800  rounded-md bg-teal-950  text-slate-200  focus:ring-2 focus:ring-teal-950 focus:border-transparent"
                  placeholder="Your role"
                />
                {errors.role && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.role.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400  mb-1">
                Overview *
              </label>
              <textarea
                {...register("overview")}
                rows={4}
                className="w-full px-4 py-2 border border-teal-800  rounded-md bg-teal-950  text-slate-200  focus:ring-2 focus:ring-teal-950 focus:border-transparent"
                placeholder="Project overview"
              />
              {errors.overview && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.overview.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400  mb-1">
                Challenge *
              </label>
              <textarea
                {...register("challenge")}
                rows={4}
                className="w-full px-4 py-2 border border-teal-800  rounded-md bg-teal-950  text-slate-200  focus:ring-2 focus:ring-teal-950 focus:border-transparent"
                placeholder="What challenges did you face?"
              />
              {errors.challenge && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.challenge.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400  mb-1">
                Solution *
              </label>
              <textarea
                {...register("solution")}
                rows={4}
                className="w-full px-4 py-2 border border-teal-800  rounded-md bg-teal-950  text-slate-200  focus:ring-2 focus:ring-teal-950 focus:border-transparent"
                placeholder="How did you solve it?"
              />
              {errors.solution && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.solution.message}
                </p>
              )}
            </div>
          </section>

          {/* Features */}
          <section className="space-y-4">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-xl font-semibold text-slate-200 ">
                Key Features
              </h3>
              <button
                type="button"
                onClick={addFeature}
                className="flex items-center gap-2 px-3 py-1  text-slate-200 rounded-md hover:bg-btn-bg-hover text-sm"
              >
                <Plus className="w-4 h-4" />
                Add Feature
              </button>
            </div>

            <div className="space-y-2">
              {watchedFeatures.map((feature, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={feature}
                    onChange={(e) => updateFeature(index, e.target.value)}
                    className="flex-1 px-4 py-2 border border-teal-800  rounded-md bg-teal-950  text-slate-200  focus:ring-2 focus:ring-teal-950 focus:border-transparent"
                    placeholder={`Feature ${index + 1}`}
                  />
                  <button
                    type="button"
                    onClick={() => removeFeature(index)}
                    className="px-3 py-2 text-red-600 hover:bg-red-50  rounded-md"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
            {errors.features && (
              <p className="text-red-500 text-xs mt-1">
                {errors.features.message}
              </p>
            )}
          </section>

          {/* Results */}
          <section className="space-y-4">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-xl font-semibold text-slate-200 ">Results</h3>
              <button
                type="button"
                onClick={addResult}
                className="flex items-center gap-2 px-3 py-1 text-slate-200 rounded-md hover:bg-btn-bg-hover text-sm"
              >
                <Plus className="w-4 h-4" />
                Add Result
              </button>
            </div>

            <div className="space-y-2">
              {watchedResults.map((result, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={result.resultValue}
                    onChange={(e) =>
                      updateResult(index, "resultValue", e.target.value)
                    }
                    className="w-1/3 px-4 py-2 border border-teal-800  rounded-md bg-teal-950  text-slate-200  focus:ring-2 focus:ring-teal-950 focus:border-transparent"
                    placeholder="Value (e.g., 95%)"
                  />
                  <input
                    type="text"
                    value={result.label}
                    onChange={(e) =>
                      updateResult(index, "label", e.target.value)
                    }
                    className="flex-1 px-4 py-2 border border-teal-800  rounded-md bg-teal-950  text-slate-200  focus:ring-2 focus:ring-teal-950 focus:border-transparent"
                    placeholder="Label (e.g., User Satisfaction)"
                  />
                  <button
                    type="button"
                    onClick={() => removeResult(index)}
                    className="px-3 py-2 text-red-600 hover:bg-red-50  rounded-md"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
            {errors.results && (
              <p className="text-red-500 text-xs mt-1">
                {errors.results.message}
              </p>
            )}
          </section>

          {/* Links */}

          <section className="space-y-4">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-xl font-semibold text-slate-200">
                Project Links
              </h3>

              <button
                type="button"
                onClick={() => append({ type: "caseStudy", url: "" })}
                className="flex items-center gap-2 px-3 py-1 text-slate-200 rounded-md hover:bg-btn-bg-hover text-sm"
              >
                <Plus className="w-4 h-4" />
                Add Link
              </button>
            </div>

            <div className="space-y-2">
              {fields.map((field, index) => (
                <div key={field.id} className="flex flex-col gap-1">
                  {/* INPUT ROW */}
                  <div className="flex gap-2">
                    {/* TYPE FIELD */}
                    <select
                      {...register(`links.${index}.type`)}
                      className="w-1/4 px-4 py-2 border border-teal-800 rounded-md"
                    >
                      <option value="caseStudy">Case Study</option>
                      <option value="code">Code</option>
                      <option value="liveDemo">Live Demo</option>
                    </select>

                    {/* URL FIELD */}
                    <input
                      {...register(`links.${index}.url`)}
                      placeholder="https://example.com"
                      className={`flex-1 px-4 py-2 border rounded-md ${
                        errors.links?.[index]?.url
                          ? "border-red-500"
                          : "border-teal-800"
                      }`}
                    />

                    <button
                      type="button"
                      onClick={() => remove(index)}
                      className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-md"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* ERROR MESSAGE FOR THIS SPECIFIC URL FIELD */}
                  {errors.links?.[index]?.url && (
                    <p className="text-red-500 text-xs">
                      {errors.links[index]?.url?.message}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {errors.links && (
              <p className="text-red-500 text-xs mt-1">
                {errors.links.message}
              </p>
            )}
          </section>

          {/* Image Gallery */}
          <section className="space-y-4">
            <h3 className="text-xl font-semibold text-slate-200  border-b pb-2">
              Image Gallery
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Desktop Images */}
              {/* Gallery Image Inputs */}
              {(["desktop", "tablet", "mobile"] as const).map((type) => {
                const images =
                  type === "desktop"
                    ? desktopImages
                    : type === "tablet"
                    ? tabletImages
                    : mobileImages;
                return (
                  <div key={type}>
                    <label className="block text-sm font-medium text-slate-400 mb-1">
                      {type} Images
                    </label>
                    <label className="cursor-pointer">
                      <div className="px-4 py-8 border-2 border-dashed rounded-md flex flex-col items-center justify-center gap-2 hover:bg-btn-bg-hover">
                        <Upload className="w-6 h-6 text-gray-400" />
                        <span>Upload {type} images</span>
                      </div>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={(e) => handleGalleryImageChange(e, type)}
                        className="hidden"
                      />
                    </label>
                    <div className="mt-2 space-y-2">
                      {images.map((file, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between bg-gray-50 p-2 rounded"
                        >
                          <span className="truncate">{file.name}</span>
                          <button
                            type="button"
                            onClick={() => removeGalleryImage(idx, type)}
                          >
                            <Trash2 className="w-4 h-4 text-red-600" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Form Actions */}
          <div className="flex justify-end gap-4 pt-6 border-t border-(--color-border) ">
            <button
              type="button"
              onClick={onCancel}
              disabled={isSubmitting}
              className="px-6 py-2 border border-teal-800  text-slate-400  rounded-md hover:bg-btn-bg-hover  disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2 text-slate-200 rounded-md hover:bg-btn-bg-hover disabled:opacity-50 flex items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <svg
                    className="animate-spin h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Saving...
                </>
              ) : (
                "Save Project"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

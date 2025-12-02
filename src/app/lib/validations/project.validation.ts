import { z } from "zod";

// --- Sub-schemas ---------------------------------------------------

const projectLinkSchema = z.object({
  type: z.enum(["caseStudy", "code", "liveDemo"]),
  url: z.string().url("Invalid URL format"),
});

const projectResultSchema = z.object({
  resultValue: z.string().min(1, "Value is required"),
  label: z.string().min(1, "Label is required"),
});

// --- Main Project Form Schema --------------------------------------

export const projectFormSchema = z.object({
  // Basic info
  title: z
    .string()
    .min(1, "Project title is required")
    .max(200, "Title too long"),

  slug: z
    .string()
    .min(1, "Slug is required")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug must be lowercase with hyphens only"
    ),

  description: z
    .string()
    .min(10, "Description must be at least 10 characters"),

  category: z.string().min(1, "Category is required"),

  tags: z.array(z.string()).min(1, "At least one tag is required"),

  // Details
  tagline: z.string().min(1, "Tagline is required"),
  company: z.string().min(1, "Company is required"),
  timeline: z.string().min(1, "Timeline is required"),
  role: z.string().min(1, "Role is required"),

  overview: z.string().min(10, "Overview must be at least 10 characters"),
  challenge: z.string().min(10, "Challenge must be at least 10 characters"),
  solution: z.string().min(10, "Solution must be at least 10 characters"),

  features: z.array(z.string()).min(1, "At least one feature is required"),

  // Nested arrays
  results: z
    .array(projectResultSchema)
    .min(1, "At least one result is required"),

  links: z.array(projectLinkSchema).min(1, "At least one link is required"),

  // File uploads
  thumbImage: z.any().refine((file) => file instanceof File || file === null, {
    message: "Thumbnail image is required",
  }),

  desktopImages: z.array(z.any()).optional(),
  tabletImages: z.array(z.any()).optional(),
  mobileImages: z.array(z.any()).optional(),
});

export type ProjectFormValues = z.infer<typeof projectFormSchema>;

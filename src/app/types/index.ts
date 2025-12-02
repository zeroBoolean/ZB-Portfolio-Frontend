// Admin & Auth
export interface Admin {
  id: string;
  email: string;
  name: string;
  role: string;
}

export interface AuthResponse {
  token: string;
  admin: Admin;
}

// Project
export type LinkType = "caseStudy" | "code" | "liveDemo";
export type ProjectLinkType = "caseStudy" | "code" | "liveDemo";

export interface ProjectLink {
  type: ProjectLinkType;
  url: string;
  id?: string;
}

export interface ProjectResult {
  id?: string;
  resultValue: string;
  label: string;
}


export interface ProjectImage {
  id?: string;
  url: string;
  deviceType: "desktop" | "tablet" | "mobile";
  order: number;
}

export interface Project {
  id?: string;
  slug: string;
  title: string;
  description: string;
  tags: string[];
  thumbImage: string; // File path or URL
  category: string;

  // Details
  tagline: string;
  company: string;
  timeline: string;
  role: string;
  overview: string;
  challenge: string;
  solution: string;
  features: string[];

  // Relations
  results: ProjectResult[];
  links: ProjectLink[];
  imageGallery: ProjectImage[];

  createdAt?: string;
  updatedAt?: string;
}

// Form-specific type for creating/updating
export interface ProjectFormData {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  thumbImage: File | null;
  category: string;

  tagline: string;
  company: string;
  timeline: string;
  role: string;
  overview: string;
  challenge: string;
  solution: string;
  features: string[];

  results: ProjectResult[];
  links: ProjectLink[];

  desktopImages: File[];
  tabletImages: File[];
  mobileImages: File[];
}

// Blog
export interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  category: string;
  tags: string[];
  author: string;
  authorImage?: string;
  readTime: number;
  featured: boolean;
  status: "published" | "draft";
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
}

// Service
export interface Service {
  id: string;
  title: string;
  slug: string;
  description: string;
  icon: string;
  features: string[];
  order: number;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

// Team Member
export interface TeamMember {
  id: string;
  name: string;
  position: string;
  bio: string;
  imageUrl: string;
  email?: string;
  linkedin?: string;
  twitter?: string;
  github?: string;
  order: number;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

// Client
export interface Client {
  id: string;
  name: string;
  logo: string;
  website?: string;
  order: number;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

// Contact Message
export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  phone?: string;
  company?: string;
  status: "new" | "read" | "replied" | "archived";
  createdAt: string;
  updatedAt: string;
}

// API Response
export interface ApiResponse<T> {
  status: string;
  data?: T;
  results?: number;
  message?: string;
}

/**
 * Application-wide constants
 */

export const APP_NAME = "ZBPortfolio";
export const APP_DESCRIPTION =
  "Professional web development and design services";
export const APP_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

// Social Media Links
export const SOCIAL_LINKS = {
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
  twitter: "https://twitter.com/yourusername",
  email: "info@zbportfolio.com",
  phone: "+1 (555) 123-4567",
};

// Contact Information
export const CONTACT_INFO = {
  email: "info@zbportfolio.com",
  phone: "+1 (555) 123-4567",
  address: "123 Business Street, City, State 12345, Country",
};

// Navigation Links
export const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Blog", href: "#blog" },
  { name: "Team", href: "#team" },
  { name: "Contact", href: "#contact" },
];

// Admin Navigation Links
export const ADMIN_NAV_LINKS = [
  { name: "Dashboard", href: "/admin/dashboard", icon: "LayoutDashboard" },
  { name: "Projects", href: "/admin/projects", icon: "Briefcase" },
  { name: "Blogs", href: "/admin/blogs", icon: "FileText" },
  { name: "Services", href: "/admin/services", icon: "Settings" },
  { name: "Team", href: "/admin/team", icon: "Users" },
  { name: "Clients", href: "/admin/clients", icon: "Building2" },
  { name: "Messages", href: "/admin/messages", icon: "Mail" },
];

// Categories
export const PROJECT_CATEGORIES = [
  "Web Development",
  "Mobile Development",
  "UI/UX Design",
  "E-Commerce",
  "Web Application",
  "Desktop Application",
];

export const BLOG_CATEGORIES = [
  "Technology",
  "Tutorial",
  "News",
  "Tips & Tricks",
  "Case Study",
  "Industry Insights",
];

// Status Options
export const PROJECT_STATUSES = ["published", "draft"] as const;
export const BLOG_STATUSES = ["published", "draft"] as const;
export const MESSAGE_STATUSES = ["new", "read", "replied", "archived"] as const;

// Pagination
export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

// Date Formats
export const DATE_FORMAT = "MMM dd, yyyy";
export const DATETIME_FORMAT = "MMM dd, yyyy HH:mm";

// File Upload
export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
export const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
];

// Validation
export const MIN_PASSWORD_LENGTH = 6;
export const MAX_PASSWORD_LENGTH = 100;
export const MIN_MESSAGE_LENGTH = 10;
export const MAX_MESSAGE_LENGTH = 5000;

// API Rate Limiting
export const API_RATE_LIMIT = 100;
export const API_RATE_LIMIT_WINDOW = 15 * 60 * 1000; // 15 minutes

// Cache Duration
export const CACHE_DURATION = {
  SHORT: 5 * 60, // 5 minutes
  MEDIUM: 30 * 60, // 30 minutes
  LONG: 60 * 60, // 1 hour
  DAY: 24 * 60 * 60, // 1 day
};

// Error Messages
export const ERROR_MESSAGES = {
  GENERIC: "Something went wrong. Please try again.",
  NETWORK: "Network error. Please check your connection.",
  UNAUTHORIZED: "Please login to continue.",
  FORBIDDEN: "You do not have permission to perform this action.",
  NOT_FOUND: "Resource not found.",
  VALIDATION: "Please check your input and try again.",
};

// Success Messages
export const SUCCESS_MESSAGES = {
  CREATED: "Created successfully!",
  UPDATED: "Updated successfully!",
  DELETED: "Deleted successfully!",
  SAVED: "Saved successfully!",
  SENT: "Sent successfully!",
};

// Loading States
export const LOADING_MESSAGES = {
  LOADING: "Loading...",
  SAVING: "Saving...",
  DELETING: "Deleting...",
  SUBMITTING: "Submitting...",
};

// Regex Patterns
export const REGEX = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  URL: /^https?:\/\/.+/,
  PHONE: /^\+?[\d\s-()]+$/,
  SLUG: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
};

// Toast Durations (milliseconds)
export const TOAST_DURATION = {
  SHORT: 2000,
  MEDIUM: 3000,
  LONG: 5000,
};

// Animation Durations (milliseconds)
export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
};

// Breakpoints (should match Tailwind config)
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
};

// Z-Index Layers
export const Z_INDEX = {
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
};

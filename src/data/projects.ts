// data/projects.ts
import { Project } from "@/app/types";

const projects: Project[] = [
  // --- 1. Nova Banking (High Quality Data) ---
  {
    id: "1",
    slug: "nova-banking",
    title: "Nova Financial App",
    tagline: "Reimagining the mobile banking experience for the Gen Z economy.",
    description: "Nova approached us to completely overhaul their legacy mobile application. The goal was to reduce friction in P2P payments and visualize spending habits in a way that felt native to a younger demographic. We rebuilt the core infrastructure using React Native and designed a dark-mode-first UI that increased daily active users by 40%.",
    thumbImage: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&q=80&w=1000",
    
    company: "Nova Bank",
    role: "Product Design & Dev",
    timeline: "Jan 2024 - Apr 2024",
    tags: ["Fintech", "Mobile App", "React Native", "UI/UX"],
    
    overview: "A 4-month sprint to modernize a banking giant's mobile presence.",
    challenge: "The existing app had a 2.1-star rating and 8 second load times. The backend was entangled in legacy code, making new feature deployment impossible.",
    solution: "We decoupled the frontend using a headless architecture and built a high-performance React Native app. We introduced 'Nova Spaces' for budget tracking and biometric instant login.",
    
    features: [
      "Biometric Authentication (FaceID/TouchID)",
      "Real-time spending analytics with D3.js",
      "P2P Instant Payments",
      "Dark Mode UI System"
    ],

    results: [
      { id: "r1", label: "App Store Rating", resultValue: "4.8/5.0" },
      { id: "r2", label: "User Retention", resultValue: "+45%" },
      { id: "r3", label: "Load Time Reduction", resultValue: "8s → 0.8s" },
      { id: "r4", label: "Transactions Processed", resultValue: "$12M+" }
    ],

    links: [
      { id: "l1", type: "Live App", url: "https://nova-bank-demo.com" },
      { id: "l2", type: "App Store", url: "#" }
    ],

    imageGallery: [
      { id: "g1", url: "https://images.unsplash.com/photo-1616077168079-7e09a677fb2c?auto=format&fit=crop&q=80&w=800", deviceType: "Mobile Login Screen" },
      { id: "g2", url: "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&q=80&w=800", deviceType: "Dashboard Analytics" }
    ]
  },

  // --- 2. Lumina AI (High Quality Data) ---
  {
    id: "2",
    slug: "lumina-ai",
    title: "Lumina Workspace",
    tagline: "An AI-powered collaborative workspace for distributed teams.",
    description: "Lumina is a SaaS platform that combines docs, whiteboards, and video chat into one infinite canvas. We handled the end-to-end development of their web platform using Next.js 14 and WebSockets for real-time collaboration.",
    thumbImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000",
    
    company: "Lumina Inc.",
    role: "Full Stack Development",
    timeline: "Aug 2023 - Dec 2023",
    tags: ["SaaS", "AI", "Next.js", "WebSockets"],
    
    overview: "Building the operating system for the future of work.",
    challenge: "Syncing state between 50+ concurrent users on a single canvas without lag was the primary technical hurdle.",
    solution: "We utilized CRDTs (Conflict-free Replicated Data Types) and a custom WebSocket server to ensure pixel-perfect synchronization across devices in real-time.",
    
    features: [
      "Real-time multi-user cursors",
      "AI Text Generation integration",
      "Infinite Canvas rendering (WebGL)",
      "Slack & Jira Integration"
    ],

    results: [
      { id: "r1", label: "Series A Funding", resultValue: "$15M" },
      { id: "r2", label: "Daily Active Users", resultValue: "50k+" },
      { id: "r3", label: "Uptime", resultValue: "99.99%" }
    ],

    links: [
      { id: "l1", type: "Website", url: "https://lumina.work" },
      { id: "l2", type: "GitHub Case Study", url: "#" }
    ],

    imageGallery: [
      { id: "g1", url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800", deviceType: "Desktop Interface" },
      { id: "g2", url: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800", deviceType: "Mobile Responsiveness" }
    ]
  },

  // --- 3. Northwind (Fixed & Enhanced) ---
  {
    id: "3",
    slug: "northwind-studio",
    title: "Northwind Studio",
    tagline: "Marketing site + CMS driving +38% lead conversion.",
    description: "A high-performance marketing site built with Next.js to showcase Northwind's portfolio and services. We focused on SEO and core web vitals.",
    thumbImage: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1600&auto=format&fit=crop",
    
    company: "Northwind",
    timeline: "2024",
    role: "Full Stack",
    tags: ["Next.js", "CMS", "SEO"],
    
    overview: "Rebranding a creative studio to attract high-ticket clients.",
    challenge: "The previous site was static and hard to update. Marketing teams needed autonomy.",
    solution: "We integrated Sanity CMS with Next.js, allowing the marketing team to build landing pages in minutes without code.",
    
    features: ["Custom CMS Fields", "Automated SEO Meta Tags", "Dynamic Routing"],
    
    results: [
      { id: "r1", label: "Lead Conversion", resultValue: "+38%" },
      { id: "r2", label: "Page Speed", resultValue: "100/100" }
    ],
    
    links: [],
    
    imageGallery: [
       { id: "g1", url: "https://images.unsplash.com/photo-1481487484168-9b930d5b7d9f?auto=format&fit=crop&q=80&w=800", deviceType: "Homepage" }
    ]
  },

  // --- 4. BrightCart (Fixed & Enhanced) ---
  {
    id: "4",
    slug: "brightcart",
    title: "BrightCart",
    tagline: "Headless e-commerce with LCP under 1.8s.",
    description: "Lightning fast shopping experience for a multi-vendor marketplace.",
    thumbImage: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1600&auto=format&fit=crop",
    
    company: "BrightCart Inc",
    timeline: "2023",
    role: "Frontend",
    tags: ["Headless", "Performance", "Payments"],
    
    overview: "Scaling e-commerce to millions of users.",
    challenge: "Handling Black Friday traffic spikes without downtime.",
    solution: "Edge caching strategies and a serverless architecture.",
    
    features: ["One-click checkout", "Global CDN", "Inventory Sync"],
    
    results: [
        { id: "r1", label: "LCP Score", resultValue: "1.8s" },
        { id: "r2", label: "Uptime", resultValue: "99.99%" }
    ],
    
    links: [],
    imageGallery: [
        { id: "g1", url: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?auto=format&fit=crop&q=80&w=800", deviceType: "Checkout" }
    ]
  },

  // --- 5. Atlas (Fixed & Enhanced) ---
  {
    id: "5",
    slug: "atlas-consulting",
    title: "Atlas Consulting",
    tagline: "Service landing pages ranked top 3 for 6 keywords.",
    description: "SEO-optimized landing pages for a global consulting firm.",
    thumbImage: "https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=1600&auto=format&fit=crop",
    
    company: "Atlas",
    timeline: "2023",
    role: "SEO & Dev",
    tags: ["Landing", "Copy", "Analytics"],
    
    overview: "Dominating search results for niche consulting terms.",
    challenge: "Ranking for highly competitive keywords in the finance sector.",
    solution: "Semantic HTML structure and programmatic SEO pages.",
    
    features: ["Programmatic SEO", "Fast Indexing", "Content Hub"],
    
    results: [
         { id: "r1", label: "Keyword Rankings", resultValue: "Top 3" },
         { id: "r2", label: "Organic Traffic", resultValue: "+150%" }
    ],
    
    links: [],
    imageGallery: [
         { id: "g1", url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800", deviceType: "Analytics Dashboard" }
    ]
  }
];

// We export the full list as 'projects'
export { projects };

// We export a subset (e.g., first 3) as 'featuredProjects'
export const featuredProjects = projects.slice(0, 3);
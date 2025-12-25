// /data/services.ts
import { ShoppingBag, Globe, Code2, Megaphone } from "lucide-react";

const services = [
  {
    title: "Shopify",
    emphasis: "Primary",
    desc: "Store build, theme work, speed fixes, and conversion-focused improvements.",
    icon: ShoppingBag,
    points: ["Theme customization", "Speed + CRO", "Apps + checkout setup"],
    tone:
      "radial-gradient(650px circle at 20% 10%, rgba(236,72,153,0.12), transparent 45%), radial-gradient(650px circle at 85% 0%, rgba(59,130,246,0.10), transparent 40%)",
    bg:
      "linear-gradient(180deg, rgba(255,255,255,0.85), rgba(255,255,255,0.65))",
  },
  {
    title: "WordPress",
    emphasis: "Core",
    desc: "Clean WordPress sites that are easy to edit and safe to maintain.",
    icon: Globe,
    points: ["Elementor / Gutenberg", "Security basics", "SEO structure"],
    tone:
      "radial-gradient(650px circle at 25% 0%, rgba(14,165,233,0.12), transparent 45%), radial-gradient(650px circle at 85% 20%, rgba(168,85,247,0.10), transparent 40%)",
    bg:
      "linear-gradient(180deg, rgba(255,255,255,0.85), rgba(248,250,252,0.75))",
  },
  {
    title: "MERN",
    emphasis: "Build",
    desc: "Web apps with clear structure, APIs, and a reliable deployment setup.",
    icon: Code2,
    points: ["Next/MERN apps", "Auth + dashboards", "APIs + integrations"],
    tone:
      "radial-gradient(650px circle at 20% 20%, rgba(168,85,247,0.12), transparent 45%), radial-gradient(650px circle at 85% 0%, rgba(34,197,94,0.08), transparent 40%)",
    bg:
      "linear-gradient(180deg, rgba(255,255,255,0.85), rgba(255,255,255,0.65))",
  },
  {
    title: "Digital Marketing",
    emphasis: "Support",
    desc: "Light support to help your site convert and track what matters.",
    icon: Megaphone,
    points: ["Tracking setup", "Landing page polish", "Basic SEO + content"],
    tone:
      "radial-gradient(650px circle at 20% 0%, rgba(245,158,11,0.10), transparent 45%), radial-gradient(650px circle at 85% 10%, rgba(14,165,233,0.10), transparent 40%)",
    bg:
      "linear-gradient(180deg, rgba(255,255,255,0.85), rgba(255,255,255,0.65))",
  },
];

export default services;

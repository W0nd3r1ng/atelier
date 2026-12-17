export type ServiceSlug =
  | "creative-direction"
  | "digital-growth"
  | "digital-development"
  | "ai-intelligence";

export type ProjectCategory =
  "branding" | "social-media" | "web-development" | "systems" | "ai";

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  blurDataURL?: string;
}

export interface VerifiedResult {
  label: string;
  value: string;
  note?: string;
}

export interface Project {
  id: string;
  slug: string;
  clientName: string;
  title: string;
  summary: string;
  categories: ProjectCategory[];
  services: ServiceSlug[];
  coverImage: ImageAsset;
  gallery: (ImageAsset & { caption?: string })[];
  featured: boolean;
  order: number;
  publishedAt: string;
  status?: "active" | "archived";
  caseStudy: {
    overview: string;
    challenge: string;
    objectives: string[];
    approach: string;
    deliverables: string[];
    results: VerifiedResult[];
  };
  testimonial?: { quote: string; author: string; role?: string };
  relatedSlugs?: string[];
  isPlaceholder?: boolean;
  layoutHint?: "feature" | "standard" | "tall" | "wide";
}

export interface Service {
  slug: ServiceSlug;
  number: string;
  title: string;
  tagline: string;
  problem: string;
  provides: string[];
  deliverables: string[];
  process: { title: string; description: string }[];
  order: number;
  visible: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo?: ImageAsset;
  order: number;
}

export interface SiteSettings {
  agencyName: string;
  tagline: string;
  description: string;
  contactEmail: string;
  phone?: string;
  address?: string;
  socials: { platform: string; url: string }[];
  studio: { story: string; philosophy: string; principles: string[] };
}

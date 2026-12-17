import { env } from "@/lib/env";
import type {
  Project,
  ProjectCategory,
  Service,
  ServiceSlug,
  SiteSettings,
  TeamMember,
} from "@/types/content";
import * as local from "@/lib/content/local";

async function sanityNotConfigured(): Promise<never> {
  throw new Error(
    "CONTENT_SOURCE=sanity is reserved for Phase 3; configure the Sanity adapter before using it.",
  );
}

const source = env.CONTENT_SOURCE;

export function getSiteSettings(): Promise<SiteSettings> {
  return source === "local" ? local.getSiteSettings() : sanityNotConfigured();
}

export function getServices(): Promise<Service[]> {
  return source === "local" ? local.getServices() : sanityNotConfigured();
}

export function getService(slug: string): Promise<Service | null> {
  return source === "local" ? local.getService(slug) : sanityNotConfigured();
}

export function getProjects(opts?: {
  category?: ProjectCategory;
}): Promise<Project[]> {
  return source === "local" ? local.getProjects(opts) : sanityNotConfigured();
}

export function getFeaturedProjects(limit?: number): Promise<Project[]> {
  return source === "local"
    ? local.getFeaturedProjects(limit)
    : sanityNotConfigured();
}

export function getProject(slug: string): Promise<Project | null> {
  return source === "local" ? local.getProject(slug) : sanityNotConfigured();
}

export function getRelatedProjects(
  project: Project,
  limit?: number,
): Promise<Project[]> {
  return source === "local"
    ? local.getRelatedProjects(project, limit)
    : sanityNotConfigured();
}

export function getProjectsByService(slug: ServiceSlug): Promise<Project[]> {
  return source === "local"
    ? local.getProjectsByService(slug)
    : sanityNotConfigured();
}

export function getTeam(): Promise<TeamMember[]> {
  return source === "local" ? local.getTeam() : sanityNotConfigured();
}

export function getAllSlugs(): Promise<{
  projects: string[];
  services: string[];
}> {
  return source === "local" ? local.getAllSlugs() : sanityNotConfigured();
}

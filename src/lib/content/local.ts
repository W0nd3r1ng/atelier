// PLACEHOLDER, DO NOT SHIP

import { seedProjects } from "@/content/seed/projects";
import { seedServices } from "@/content/seed/services";
import { seedSettings } from "@/content/seed/settings";
import { seedTeam } from "@/content/seed/team";
import type {
  Project,
  ProjectCategory,
  Service,
  ServiceSlug,
  SiteSettings,
  TeamMember,
} from "@/types/content";

const publishedProjects = () =>
  seedProjects
    .filter((project) => project.status !== "archived")
    .sort((a, b) => a.order - b.order);

export async function getSiteSettings(): Promise<SiteSettings> {
  return seedSettings;
}

export async function getServices(): Promise<Service[]> {
  return seedServices
    .filter((service) => service.visible)
    .sort((a, b) => a.order - b.order);
}

export async function getService(slug: string): Promise<Service | null> {
  return (
    seedServices.find((service) => service.slug === slug && service.visible) ??
    null
  );
}

export async function getProjects(opts?: {
  category?: ProjectCategory;
}): Promise<Project[]> {
  const projects = publishedProjects();
  return opts?.category
    ? projects.filter((project) => project.categories.includes(opts.category!))
    : projects;
}

export async function getFeaturedProjects(limit?: number): Promise<Project[]> {
  const projects = publishedProjects().filter((project) => project.featured);
  return typeof limit === "number" ? projects.slice(0, limit) : projects;
}

export async function getProject(slug: string): Promise<Project | null> {
  return publishedProjects().find((project) => project.slug === slug) ?? null;
}

export async function getRelatedProjects(
  project: Project,
  limit = 3,
): Promise<Project[]> {
  const projects = publishedProjects();
  const explicitlyRelated = (project.relatedSlugs ?? [])
    .map((slug) => projects.find((candidate) => candidate.slug === slug))
    .filter((candidate): candidate is Project => Boolean(candidate));
  const fallbacks = projects.filter(
    (candidate) =>
      candidate.slug !== project.slug &&
      !explicitlyRelated.some((related) => related.slug === candidate.slug),
  );
  return [...explicitlyRelated, ...fallbacks].slice(0, limit);
}

export async function getProjectsByService(
  slug: ServiceSlug,
): Promise<Project[]> {
  return publishedProjects().filter((project) =>
    project.services.includes(slug),
  );
}

export async function getTeam(): Promise<TeamMember[]> {
  return [...seedTeam].sort((a, b) => a.order - b.order);
}

export async function getAllSlugs(): Promise<{
  projects: string[];
  services: string[];
}> {
  return {
    projects: publishedProjects().map((project) => project.slug),
    services: (await getServices()).map((service) => service.slug),
  };
}

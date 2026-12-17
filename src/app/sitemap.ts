import type { MetadataRoute } from "next";
import { features } from "@/config/features";
import { getAllSlugs } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const slugs = await getAllSlugs();
  const routes = [
    "",
    "/work",
    "/services",
    "/studio",
    "/contact",
    "/privacy",
    "/terms",
    ...(features.labs !== "off" ? ["/labs"] : []),
    ...(features.intelligence !== "off" ? ["/intelligence"] : []),
  ];
  return [
    ...routes.map((route) => ({ url: `${baseUrl}${route}` })),
    ...slugs.projects.map((slug) => ({
      url: `${baseUrl}/work/${slug}`,
    })),
    ...slugs.services.map((slug) => ({
      url: `${baseUrl}/services/${slug}`,
    })),
  ];
}

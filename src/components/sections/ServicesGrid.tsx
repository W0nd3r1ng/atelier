import type { Project, Service } from "@/types/content";
import { ServiceRows } from "@/components/sections/ServiceRows";

export function ServicesGrid({
  services,
  projects,
}: {
  services: Service[];
  projects: Project[];
}) {
  return <ServiceRows services={services} projects={projects} />;
}

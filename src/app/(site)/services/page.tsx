import { getServices } from "@/lib/content";
import { getProjects } from "@/lib/content";
import { ServiceRows } from "@/components/sections/ServiceRows";

export default async function ServicesPage() {
  const [services, projects] = await Promise.all([
    getServices(),
    getProjects(),
  ]);
  return <ServiceRows services={services} projects={projects} />;
}

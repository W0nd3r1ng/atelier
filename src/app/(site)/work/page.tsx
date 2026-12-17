import Link from "next/link";
import { getProjects } from "@/lib/content";
import type { ProjectCategory } from "@/types/content";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassChip } from "@/components/ui/GlassChip";
import { EditorialGrid } from "@/components/sections/EditorialGrid";

export const instant = false;

const categories: { value: "all" | ProjectCategory; label: string }[] = [
  { value: "all", label: "All" },
  { value: "branding", label: "Branding" },
  { value: "social-media", label: "Social Media" },
  { value: "web-development", label: "Web Development" },
  { value: "systems", label: "Systems" },
  { value: "ai", label: "AI" },
];

export default async function WorkPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  const validCategory = categories.find(
    (category) =>
      category.value !== "all" && category.value === params.category,
  )?.value;
  const category = validCategory as ProjectCategory | undefined;
  const projects = await getProjects(category ? { category } : undefined);

  return (
    <Section labelledBy="work-title">
      <Container>
        <SectionHeading
          eyebrow="Portfolio"
          title="Selected work"
          id="work-title"
        />
        <nav
          aria-label="Filter projects"
          className="mt-10 flex flex-wrap gap-2"
        >
          {categories.map((item) => (
            <GlassChip
              key={item.value}
              href={
                item.value === "all" ? "/work" : `/work?category=${item.value}`
              }
              active={
                !category ? item.value === "all" : item.value === category
              }
            >
              {item.label}
            </GlassChip>
          ))}
        </nav>
        {projects.length > 0 ? (
          <div className="mt-10">
            <EditorialGrid projects={projects} />
          </div>
        ) : (
          <div className="rounded-card border-border bg-surface mt-10 border p-8">
            <h2 className="text-h3">No projects in this category yet.</h2>
            <Link
              href="/work"
              className="text-accent mt-4 inline-block text-sm"
            >
              View all work
            </Link>
          </div>
        )}
      </Container>
    </Section>
  );
}

import Link from "next/link";
import type { Project } from "@/types/content";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EditorialGrid } from "@/components/sections/EditorialGrid";

export function SelectedWorks({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;
  return (
    <Section labelledBy="selected-works-title">
      <Container>
        <div className="flex items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Selected work"
            title="Built to create impact"
            id="selected-works-title"
          />
          <Link
            href="/work"
            className="text-accent hover:text-blush hidden text-sm font-semibold md:block"
          >
            View all work
          </Link>
        </div>
        <div className="mt-12">
          <EditorialGrid projects={projects.slice(0, 5)} />
        </div>
      </Container>
    </Section>
  );
}

import type { Project } from "@/types/content";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectCard } from "@/components/sections/ProjectCard";

const slots = [
  "lg:col-span-8",
  "lg:col-span-4 lg:mt-24",
  "lg:col-span-5",
  "lg:col-span-7 lg:-mt-12",
  "lg:col-span-8 lg:col-start-3",
] as const;

const hintAspects: Record<NonNullable<Project["layoutHint"]>, string> = {
  feature: "lg:aspect-[16/10]",
  standard: "lg:aspect-[4/5]",
  tall: "lg:aspect-[3/4]",
  wide: "lg:aspect-[21/9]",
};

export function EditorialGrid({
  projects,
  sizes,
}: {
  projects: Project[];
  sizes?: string;
}) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-12 lg:items-start">
      {projects.map((project, index) => {
        const slot = index % slots.length;
        const hintAspect =
          project.layoutHint && hintAspects[project.layoutHint]
            ? hintAspects[project.layoutHint]
            : slot === 0
              ? "lg:aspect-[16/10]"
              : slot === 1
                ? "lg:aspect-[4/5]"
                : slot === 2
                  ? "lg:aspect-[4/5]"
                  : slot === 3
                    ? "lg:aspect-[3/2]"
                    : "lg:aspect-[21/9]";

        return (
          <Reveal key={project.id} className={slots[slot]}>
            <ProjectCard
              project={project}
              className="h-full"
              aspectClassName={`aspect-[4/5] md:aspect-[3/2] ${hintAspect}`}
              sizes={sizes}
              editorial
            />
          </Reveal>
        );
      })}
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types/content";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Chips";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 640px",
  className,
  aspectClassName = "aspect-[16/10]",
  editorial = false,
}: {
  project: Project;
  sizes?: string;
  className?: string;
  aspectClassName?: string;
  editorial?: boolean;
}) {
  const year = project.publishedAt.slice(0, 4);
  return (
    <Card className={cn("group relative overflow-hidden p-0", className)}>
      <Link
        href={`/work/${project.slug}`}
        className="block"
        aria-label={`${project.clientName} — ${project.title}`}
      >
        <div
          className={cn(
            "bg-surface-raised relative overflow-hidden",
            aspectClassName,
          )}
        >
          <Image
            src={project.coverImage.src}
            alt={project.coverImage.alt}
            width={project.coverImage.width}
            height={project.coverImage.height}
            sizes={sizes}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] group-focus:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-bg)_0%,transparent_58%)] opacity-0 transition-opacity duration-300 group-hover:opacity-80 group-focus:opacity-80" />
          {project.isPlaceholder ? (
            <span className="glass rounded-pill absolute top-4 left-4 px-3 py-2 text-xs">
              PLACEHOLDER
            </span>
          ) : null}
          {editorial ? (
            <GlassPanel className="absolute right-4 bottom-4 left-4 p-3 md:left-auto md:w-[16rem]">
              <div className="flex items-center justify-between gap-3">
                <span className="label truncate">{project.clientName}</span>
                <span className="label">{year}</span>
              </div>
              <p className="mt-2 text-sm font-semibold">{project.title}</p>
              <p className="text-text-muted mt-1 text-xs">
                {project.categories
                  .map((category) => category.replaceAll("-", " "))
                  .join(" · ")}
              </p>
            </GlassPanel>
          ) : null}
        </div>
        {!editorial ? (
          <div className="p-6">
            <p className="text-text-muted text-sm">{project.clientName}</p>
            <h3 className="text-h3 mt-2">{project.title}</h3>
            <p className="text-text-muted mt-3 text-sm leading-6">
              {project.summary}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.categories.map((category) => (
                <Tag key={category}>{category.replaceAll("-", " ")}</Tag>
              ))}
            </div>
          </div>
        ) : null}
      </Link>
    </Card>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  getAllSlugs,
  getProject,
  getRelatedProjects,
  getServices,
} from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/sections/ProjectCard";

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.projects.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: [project.coverImage.src],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const [related, services] = await Promise.all([
    getRelatedProjects(project, 3),
    getServices(),
  ]);

  return (
    <>
      <Section labelledBy="project-title">
        <Container>
          {project.isPlaceholder ? (
            <p className="text-accent mb-5 text-xs font-semibold tracking-[0.2em] uppercase">
              PLACEHOLDER — DO NOT SHIP
            </p>
          ) : null}
          <p className="text-text-muted text-sm">{project.clientName}</p>
          <h1
            id="project-title"
            className="text-h1 mt-3 max-w-4xl font-semibold"
          >
            {project.title}
          </h1>
          <p className="text-text-muted mt-6 max-w-2xl text-lg">
            {project.summary}
          </p>
          <Image
            src={project.coverImage.src}
            alt={project.coverImage.alt}
            width={project.coverImage.width}
            height={project.coverImage.height}
            sizes="(max-width: 1280px) 100vw, 1280px"
            priority
            className="rounded-card border-border mt-12 aspect-[16/10] w-full border object-cover"
          />
        </Container>
      </Section>

      <Section labelledBy="overview-title" className="border-t border-white/10">
        <Container className="grid gap-8 md:grid-cols-[1fr_2fr]">
          <h2 id="overview-title" className="text-h3">
            Overview
          </h2>
          <p className="text-text-muted text-lg leading-8">
            {project.caseStudy.overview}
          </p>
        </Container>
      </Section>

      {project.caseStudy.challenge ? (
        <Section
          labelledBy="challenge-title"
          className="border-t border-white/10"
        >
          <Container className="grid gap-8 md:grid-cols-[1fr_2fr]">
            <h2 id="challenge-title" className="text-h3">
              Challenge
            </h2>
            <p className="text-text-muted text-lg leading-8">
              {project.caseStudy.challenge}
            </p>
          </Container>
        </Section>
      ) : null}

      {project.caseStudy.objectives.length > 0 ? (
        <Section
          labelledBy="objectives-title"
          className="border-t border-white/10"
        >
          <Container>
            <h2 id="objectives-title" className="text-h3">
              Objectives
            </h2>
            <ul className="mt-6 grid gap-3 md:grid-cols-2">
              {project.caseStudy.objectives.map((objective) => (
                <li
                  key={objective}
                  className="rounded-card border-border text-text-muted border p-5"
                >
                  {objective}
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      {project.caseStudy.approach ? (
        <Section
          labelledBy="approach-title"
          className="border-t border-white/10"
        >
          <Container className="grid gap-8 md:grid-cols-[1fr_2fr]">
            <h2 id="approach-title" className="text-h3">
              Approach
            </h2>
            <p className="text-text-muted text-lg leading-8">
              {project.caseStudy.approach}
            </p>
          </Container>
        </Section>
      ) : null}

      {project.caseStudy.deliverables.length > 0 ? (
        <Section
          labelledBy="deliverables-title"
          className="border-t border-white/10"
        >
          <Container>
            <h2 id="deliverables-title" className="text-h3">
              Services and deliverables
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {project.services.map((slug) => (
                <p key={slug} className="text-accent text-sm">
                  {services.find((service) => service.slug === slug)?.title ??
                    slug}
                </p>
              ))}
              {project.caseStudy.deliverables.map((deliverable) => (
                <p
                  key={deliverable}
                  className="rounded-card border-border text-text-muted border p-5"
                >
                  {deliverable}
                </p>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {project.gallery.length > 0 ? (
        <Section
          labelledBy="gallery-title"
          className="border-t border-white/10"
        >
          <Container>
            <h2 id="gallery-title" className="text-h3">
              Gallery
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {project.gallery.map((image, index) => (
                <figure key={`${image.src}-${index}`}>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="rounded-card aspect-[16/10] w-full object-cover"
                  />
                  {image.caption ? (
                    <figcaption className="text-text-muted mt-3 text-sm">
                      {image.caption}
                    </figcaption>
                  ) : null}
                </figure>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {project.caseStudy.results.length > 0 ? (
        <Section
          labelledBy="results-title"
          className="border-t border-white/10"
        >
          <Container>
            <h2 id="results-title" className="text-h3">
              Verified results
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {project.caseStudy.results.map((result) => (
                <div
                  key={result.label}
                  className="rounded-card border-border bg-surface border p-6"
                >
                  <p className="text-h3 text-accent">{result.value}</p>
                  <p className="text-text-muted mt-2 text-sm">{result.label}</p>
                  {result.note ? (
                    <p className="text-muted mt-2 text-xs">{result.note}</p>
                  ) : null}
                </div>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {project.testimonial ? (
        <Section
          labelledBy="testimonial-title"
          className="border-t border-white/10"
        >
          <Container>
            <blockquote className="text-h3 max-w-3xl">
              “{project.testimonial.quote}”
            </blockquote>
            <p id="testimonial-title" className="text-text-muted mt-5 text-sm">
              {project.testimonial.author}
              {project.testimonial.role ? ` — ${project.testimonial.role}` : ""}
            </p>
          </Container>
        </Section>
      ) : null}

      {related.length > 0 ? (
        <Section
          labelledBy="related-title"
          className="border-t border-white/10"
        >
          <Container>
            <h2 id="related-title" className="text-h3">
              Related projects
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((item) => (
                <ProjectCard key={item.id} project={item} />
              ))}
            </div>
            <Button
              href={`/contact?service=${project.services[0]}`}
              className="mt-10"
            >
              Start a project
            </Button>
          </Container>
        </Section>
      ) : null}
    </>
  );
}

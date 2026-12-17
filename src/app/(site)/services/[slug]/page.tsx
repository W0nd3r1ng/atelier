import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllSlugs, getProjectsByService, getService } from "@/lib/content";
import type { ServiceSlug } from "@/types/content";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/sections/ProjectCard";

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.services.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getService(slug);
  return service ? { title: service.title, description: service.tagline } : {};
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) notFound();
  const projects = await getProjectsByService(slug as ServiceSlug);

  return (
    <>
      <Section labelledBy="service-title">
        <Container>
          <p className="text-accent text-xs">{service.number}</p>
          <h1 id="service-title" className="text-h1 mt-4 max-w-4xl">
            {service.title}
          </h1>
          <p className="text-text-muted mt-6 max-w-2xl text-lg">
            {service.tagline}
          </p>
        </Container>
      </Section>
      <Section labelledBy="problem-title" className="border-t border-white/10">
        <Container className="grid gap-8 md:grid-cols-[1fr_2fr]">
          <h2 id="problem-title" className="text-h3">
            Business problem
          </h2>
          <p className="text-text-muted text-lg leading-8">{service.problem}</p>
        </Container>
      </Section>
      <Section labelledBy="provides-title" className="border-t border-white/10">
        <Container>
          <h2 id="provides-title" className="text-h3">
            What ATELIER provides
          </h2>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {service.provides.map((item) => (
              <li
                key={item}
                className="rounded-card border-border text-text-muted border p-5"
              >
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </Section>
      <Section
        labelledBy="deliverables-title"
        className="border-t border-white/10"
      >
        <Container>
          <h2 id="deliverables-title" className="text-h3">
            Deliverables
          </h2>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {service.deliverables.map((item) => (
              <p
                key={item}
                className="rounded-card bg-surface text-text-muted p-5"
              >
                {item}
              </p>
            ))}
          </div>
        </Container>
      </Section>
      <Section labelledBy="process-title" className="border-t border-white/10">
        <Container>
          <h2 id="process-title" className="text-h3">
            Process
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {service.process.map((step, index) => (
              <div
                key={step.title}
                className="rounded-card border-border border p-6"
              >
                <p className="text-accent text-xs">0{index + 1}</p>
                <h3 className="mt-4 text-xl">{step.title}</h3>
                <p className="text-text-muted mt-3 text-sm leading-6">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
      {projects.length > 0 ? (
        <Section
          labelledBy="service-work-title"
          className="border-t border-white/10"
        >
          <Container>
            <h2 id="service-work-title" className="text-h3">
              Relevant work
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {projects.slice(0, 4).map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}
      <Section className="border-t border-white/10">
        <Container>
          <h2 className="text-h3">Have a project in mind?</h2>
          <Button href={`/contact?service=${service.slug}`} className="mt-6">
            Start a project
          </Button>
        </Container>
      </Section>
    </>
  );
}

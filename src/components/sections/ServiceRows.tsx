"use client";

import { useEffect, useState } from "react";
import type { Project, Service } from "@/types/content";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Button } from "@/components/ui/Button";

export function ServiceRows({
  services,
  projects,
}: {
  services: Service[];
  projects: Project[];
}) {
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)").matches;
    const frame = window.requestAnimationFrame(() => {
      setOpenSlug(desktop && services[0] ? services[0].slug : null);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [services]);

  if (services.length === 0) return null;

  return (
    <Section labelledBy="services-title" className="bg-bg">
      <Container>
        <SectionHeading
          eyebrow="What we create"
          title="Four departments. One integrated practice."
          id="services-title"
        />
        <div className="mt-14">
          {services.map((service) => {
            const open = openSlug === service.slug;
            const panelId = `service-panel-${service.slug}`;
            const related = projects.find((project) =>
              project.services.includes(service.slug),
            );

            return (
              <article
                key={service.slug}
                className="border-t border-white/10 last:border-b"
              >
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenSlug(open ? null : service.slug)}
                  className="group grid min-h-32 w-full items-center gap-4 py-6 text-left md:grid-cols-[5rem_1fr_2fr_3rem]"
                >
                  <span className="label text-accent group-hover:text-blush transition-colors">
                    {service.number}
                  </span>
                  <span className="text-h3 font-semibold transition-transform duration-300 group-hover:translate-x-2">
                    {service.title}
                  </span>
                  <span className="text-text-muted text-sm md:justify-self-end">
                    {service.tagline}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-accent justify-self-end text-3xl"
                  >
                    {open ? "−" : "+"}
                  </span>
                </button>
                {open ? (
                  <div
                    id={panelId}
                    role="region"
                    aria-label={`${service.title} details`}
                    className="grid gap-6 pb-8 md:grid-cols-[1.4fr_1fr]"
                  >
                    <div>
                      <p className="label mb-5">What we do</p>
                      <ul className="grid gap-3 sm:grid-cols-2">
                        {service.provides.map((item) => (
                          <li
                            key={item}
                            className="border-accent/50 border-l pl-4 text-sm leading-6"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <GlassPanel
                      variant="strong"
                      interactive
                      className="relative overflow-hidden p-6"
                    >
                      {related ? (
                        <div
                          className="mb-5 aspect-[16/10] rounded-xl bg-cover bg-center opacity-80"
                          style={{
                            backgroundImage: `url(${related.coverImage.src})`,
                          }}
                          role="img"
                          aria-label={related.coverImage.alt}
                        />
                      ) : (
                        <div className="bg-elevated mb-5 aspect-[16/10] rounded-xl border border-white/10" />
                      )}
                      <p className="text-text-muted text-sm">
                        {related
                          ? "Related placeholder work"
                          : "Selected work coming soon"}
                      </p>
                      <Button
                        href={`/services/${service.slug}`}
                        size="sm"
                        className="mt-5"
                      >
                        Explore {service.title}
                      </Button>
                    </GlassPanel>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

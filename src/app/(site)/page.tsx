import { Container } from "@/components/ui/Container";
import { Hero } from "@/components/sections/Hero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { SelectedWorks } from "@/components/sections/SelectedWorks";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Button } from "@/components/ui/Button";
import { features } from "@/config/features";
import {
  getFeaturedProjects,
  getServices,
  getSiteSettings,
} from "@/lib/content";
import { siteConfig } from "@/config/site";
import { AmbientGlow } from "@/components/ui/AmbientGlow";
import { GridLines } from "@/components/ui/GridLines";
import { LabsPreview } from "@/components/sections/LabsPreview";

export default async function HomePage() {
  const [projects, services, settings] = await Promise.all([
    getFeaturedProjects(6),
    getServices(),
    getSiteSettings(),
  ]);

  return (
    <>
      <Hero featuredProjects={projects.slice(0, 3)} />
      <Section
        labelledBy="studio-statement-title"
        className="overflow-hidden border-t border-white/10"
      >
        <GridLines className="opacity-30" />
        <AmbientGlow size="30rem" x="92%" y="55%" opacity={0.12} />
        <Container className="relative">
          <Reveal>
            <p className="label mb-8">Studio statement</p>
            <h2
              id="studio-statement-title"
              className="text-h1 max-w-5xl leading-[0.98] font-semibold"
            >
              Great work happens when{" "}
              <span className="font-accent text-blush">creative thinking</span>{" "}
              meets intelligent technology.
            </h2>
            <div className="mt-16 max-w-4xl">
              {siteConfig.statementWords.map((word, index) => (
                <p
                  key={word}
                  tabIndex={0}
                  className="group text-h2 text-text-muted hover:text-text focus:text-text border-t border-white/10 py-5 transition-colors"
                >
                  <span className="label text-accent mr-5">0{index + 1}</span>
                  {word}
                </p>
              ))}
            </div>
          </Reveal>
        </Container>
      </Section>
      <SelectedWorks projects={projects} />
      <ServicesGrid services={services} projects={projects} />
      {features.labs !== "off" ? <LabsPreview mode={features.labs} /> : null}
      {features.intelligence !== "off" ? (
        <Section
          labelledBy="intelligence-title"
          className="border-t border-white/10"
        >
          <Container>
            <SectionHeading
              eyebrow="ATELIER Intelligence"
              title="Meet your digital creative consultant"
              id="intelligence-title"
            />
          </Container>
        </Section>
      ) : null}
      {settings.studio.philosophy ? (
        <Section
          labelledBy="studio-teaser-title"
          className="border-t border-white/10"
        >
          <Container>
            <SectionHeading
              eyebrow="The studio"
              title={settings.studio.philosophy}
              id="studio-teaser-title"
            />
            <Button href="/studio" variant="secondary" className="mt-8">
              Discover our studio
            </Button>
          </Container>
        </Section>
      ) : null}
      <Section
        labelledBy="final-cta-title"
        className="overflow-hidden border-t border-white/10"
      >
        <AmbientGlow size="38rem" x="50%" y="50%" opacity={0.12} />
        <Container className="relative text-center">
          <SectionHeading
            eyebrow="Start a conversation"
            title="Have something in mind? Let's make it happen."
            id="final-cta-title"
            className="mx-auto"
          />
          <p className="text-text-muted mt-5 max-w-xl">
            Tell us what you&apos;re building, improving, or imagining.
            Let&apos;s explore what&apos;s possible.
          </p>
          <div className="glass mt-10 inline-flex flex-wrap justify-center gap-3 p-3">
            <Button href="/contact">Start a project</Button>
            <Button href="/contact" variant="secondary">
              Talk to our team
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}

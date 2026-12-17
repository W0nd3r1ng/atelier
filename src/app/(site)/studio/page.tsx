import { getSiteSettings, getTeam } from "@/lib/content";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AmbientGlow } from "@/components/ui/AmbientGlow";
import { GridLines } from "@/components/ui/GridLines";

export default async function StudioPage() {
  const [settings, team] = await Promise.all([getSiteSettings(), getTeam()]);

  return (
    <>
      <Section labelledBy="studio-title">
        <Container className="grid items-end gap-8 md:grid-cols-[1fr_1fr]">
          <SectionHeading
            eyebrow="About the studio"
            title="Creative thinking meets intelligent execution."
            id="studio-title"
            className="max-w-xl"
          />
          <p className="text-text-muted max-w-md text-lg md:justify-self-end">
            An independent creative and technology studio for brands, digital
            products, and intelligent systems.
          </p>
        </Container>
      </Section>
      {settings.studio.story ? (
        <Section
          labelledBy="story-title"
          className="overflow-hidden border-t border-white/10"
        >
          <GridLines className="opacity-20" />
          <AmbientGlow size="28rem" x="8%" y="70%" opacity={0.1} />
          <Container className="relative grid gap-10 md:grid-cols-12">
            <p className="label md:col-span-3">Our story</p>
            <p
              id="story-title"
              className="text-h2 max-w-4xl leading-[1.08] md:col-span-9"
            >
              {settings.studio.story}
            </p>
          </Container>
        </Section>
      ) : null}
      {settings.studio.philosophy ? (
        <Section
          labelledBy="philosophy-title"
          className="bg-surface border-t border-white/10"
        >
          <Container className="grid gap-10 md:grid-cols-12">
            <h2 id="philosophy-title" className="text-h3 md:col-span-3">
              Philosophy
            </h2>
            <p className="text-text-muted text-h3 max-w-3xl leading-[1.25] md:col-span-8 md:col-start-5">
              {settings.studio.philosophy}
            </p>
          </Container>
        </Section>
      ) : null}
      {settings.studio.principles.length > 0 ? (
        <Section
          labelledBy="principles-title"
          className="border-t border-white/10"
        >
          <Container>
            <h2 id="principles-title" className="text-h3">
              Working principles
            </h2>
            <div className="mt-10">
              {settings.studio.principles.map((principle, index) => (
                <p
                  key={principle}
                  className="text-h3 text-text-muted border-t border-white/10 py-6 last:border-b"
                >
                  <span className="label text-accent mr-5">0{index + 1}</span>
                  {principle}
                </p>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}
      <Section labelledBy="process-title" className="border-t border-white/10">
        <Container>
          <h2 id="process-title" className="text-h3">
            Working process
          </h2>
          <p className="label mt-3">Draft copy — agency to approve</p>
          <div className="rounded-card mt-10 grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-3">
            {[
              [
                "01",
                "Discover",
                "Align on the business, audience, ambition, and constraints.",
              ],
              [
                "02",
                "Create",
                "Shape and test the strategy, experience, and visual direction.",
              ],
              [
                "03",
                "Deliver",
                "Build, refine, launch, and establish a clear next step.",
              ],
            ].map(([number, title, copy]) => (
              <article key={title} className="bg-bg p-6 md:p-8">
                <p className="label text-accent">{number}</p>
                <h3 className="text-h3 mt-5">{title}</h3>
                <p className="text-text-muted mt-4 text-sm leading-7">{copy}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>
      {team.length > 0 ? (
        <Section labelledBy="team-title" className="border-t border-white/10">
          <Container>
            <h2 id="team-title" className="text-h3">
              Team
            </h2>
            <div className="mt-10 space-y-16">
              {team.map((member, index) => (
                <article key={member.id} className="grid gap-8 md:grid-cols-12">
                  {member.photo ? (
                    <div
                      className={`md:col-span-5 ${index % 2 ? "md:col-start-8" : ""}`}
                    >
                      <div className="rounded-card bg-surface aspect-[4/5] overflow-hidden border border-white/10">
                        {/* Real approved imagery only. */}
                        <Image
                          src={member.photo.src}
                          alt={member.photo.alt}
                          width={member.photo.width}
                          height={member.photo.height}
                          className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                        />
                      </div>
                    </div>
                  ) : null}
                  <div
                    className={`self-end md:col-span-6 ${member.photo ? (index % 2 ? "md:col-start-1 md:row-start-1" : "md:col-start-7") : "md:col-span-8"}`}
                  >
                    <p className="label">{member.role}</p>
                    <h3 className="text-h2 mt-4">{member.name}</h3>
                    <p className="text-text-muted mt-5 max-w-2xl text-lg leading-8">
                      {member.bio}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}
    </>
  );
}

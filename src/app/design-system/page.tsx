import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Tag, FilterChip } from "@/components/ui/Chips";
import {
  Label as FieldLabel,
  Input,
  Textarea,
  Select,
  FieldError,
} from "@/components/ui/Field";
import { Wordmark } from "@/components/brand/Wordmark";
import { Monogram } from "@/components/brand/Monogram";
import { Reveal } from "@/components/motion/Reveal";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { GlassChip } from "@/components/ui/GlassChip";
import { AmbientGlow } from "@/components/ui/AmbientGlow";
import { GridLines } from "@/components/ui/GridLines";
import { Label } from "@/components/ui/Label";
import { PointerGlow } from "@/components/ui/PointerGlow";

export const metadata: Metadata = {
  title: "Design System",
  robots: { index: false, follow: false },
};

const swatches = [
  ["Obsidian", "obsidian", "bg-obsidian", "#0B0A0D"],
  ["Graphite", "graphite", "bg-graphite", "#151319"],
  ["Elevated", "elevated", "bg-elevated", "#201B22"],
  ["Electric Pink", "pink", "bg-pink", "#FF4FA3"],
  ["Hot Rose", "rose", "bg-rose", "#FF2D7A"],
  ["Soft Blush", "blush", "bg-blush", "#FFC0DA"],
  ["Warm White", "warm-white", "bg-warm-white", "#F7F3F5"],
  ["Muted Grey", "muted", "bg-muted", "#A49BA3"],
] as const;

export default function DesignSystemPage() {
  if (
    process.env.NODE_ENV === "production" &&
    process.env.NEXT_PUBLIC_SHOW_DESIGN_SYSTEM !== "true"
  ) {
    notFound();
  }

  return (
    <main>
      <Section>
        <Container>
          <SectionHeading
            eyebrow="ATELIER / Phase 1"
            title="Brand and design system"
            id="design-system-title"
          />
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {swatches.map(([name, token, className, hex]) => (
              <Card key={token} className="overflow-hidden p-0">
                <div className={`h-24 ${className}`} />
                <div className="p-4">
                  <p className="font-semibold">{name}</p>
                  <p className="text-text-muted mt-1 text-xs">{hex}</p>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>
      <Section className="border-t border-white/10">
        <Container>
          <SectionHeading
            eyebrow="Typography"
            title="Confident and spacious"
            id="type-title"
          />
          <div className="mt-10 space-y-6">
            <p className="text-display leading-none font-semibold">Display</p>
            <p className="text-h1 font-semibold">Heading 1</p>
            <p className="text-h2 font-semibold">Heading 2</p>
            <p className="text-h3 font-semibold">Heading 3</p>
            <p className="text-text-muted max-w-xl text-lg">
              Body copy uses Inter for clear, accessible reading.
            </p>
            <p className="font-accent text-h2">Occasional editorial accent</p>
          </div>
        </Container>
      </Section>
      <Section className="border-t border-white/10">
        <Container>
          <SectionHeading
            eyebrow="Actions"
            title="Buttons and chips"
            id="actions-title"
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button size="sm">Small</Button>
            <Button size="lg">Large</Button>
            <Button disabled>Disabled</Button>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Tag>Branding</Tag>
            <FilterChip href="?filter=all" active>
              All
            </FilterChip>
            <FilterChip href="?filter=ai">AI</FilterChip>
          </div>
        </Container>
      </Section>
      <Section className="border-t border-white/10">
        <Container>
          <SectionHeading
            eyebrow="Content"
            title="Cards and fields"
            id="content-title"
          />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Card className="p-6">
              <p className="text-accent text-sm">Card label</p>
              <h3 className="text-h3 mt-3">Card title</h3>
              <p className="text-text-muted mt-3">
                A restrained surface for portfolio and service content.
              </p>
            </Card>
            <div className="space-y-5">
              <div>
                <FieldLabel htmlFor="name">Name</FieldLabel>
                <Input id="name" placeholder="Your name" />
              </div>
              <div>
                <FieldLabel htmlFor="select">Service</FieldLabel>
                <Select id="select" defaultValue="creative">
                  <option value="creative">Creative Direction</option>
                </Select>
              </div>
              <div>
                <FieldLabel htmlFor="message">Message</FieldLabel>
                <Textarea
                  id="message"
                  aria-invalid="true"
                  aria-describedby="message-error"
                />
                <FieldError id="message-error">
                  Please add a little more detail.
                </FieldError>
              </div>
            </div>
          </div>
        </Container>
      </Section>
      <Section className="border-t border-white/10">
        <Container>
          <SectionHeading
            eyebrow="Brand"
            title="Logo placeholders"
            id="brand-title"
          />
          <div className="mt-8 flex items-end gap-10">
            <Wordmark />
            <Monogram className="h-16 w-16" />
            <Monogram className="h-4 w-4" />
          </div>
        </Container>
      </Section>
      <Section className="border-t border-white/10">
        <Container>
          <SectionHeading
            eyebrow="Motion"
            title="Purposeful reveal"
            id="motion-title"
          />
          <Reveal className="rounded-card border-accent/30 bg-surface shadow-glow mt-8 border p-10">
            <p className="text-h3">
              Content remains visible without JavaScript or with reduced motion.
            </p>
          </Reveal>
        </Container>
      </Section>
      <Section className="border-t border-white/10">
        <Container>
          <SectionHeading
            eyebrow="Atmosphere"
            title="Glass, light, and technical detail"
            id="glass-title"
          />
          <Label className="mt-8 inline-flex">Small utility label</Label>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            <GlassPanel className="relative min-h-52 overflow-hidden p-6">
              <AmbientGlow size="16rem" x="80%" y="20%" opacity={0.16} />
              <p className="text-h3 relative">Glass over flat</p>
              <p className="text-text-muted relative mt-3 text-sm">
                Base glass surface.
              </p>
            </GlassPanel>
            <div className="rounded-card relative min-h-52 overflow-hidden bg-[linear-gradient(135deg,var(--color-elevated),var(--color-rose))] p-6">
              <GlassPanel variant="strong" glow className="h-full p-6">
                <p className="text-h3">Strong glass</p>
                <p className="text-text-muted mt-3 text-sm">
                  Dense text over a gradient.
                </p>
              </GlassPanel>
            </div>
            <PointerGlow className="rounded-card relative min-h-52 overflow-hidden bg-[linear-gradient(135deg,var(--color-graphite),var(--color-elevated))] p-6">
              <GridLines />
              <GlassPanel variant="strong" className="relative mt-16 p-5">
                <p className="text-sm">Glass over a grid and pointer glow</p>
              </GlassPanel>
            </PointerGlow>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <GlassChip href="?filter=all" active>
              All work
            </GlassChip>
            <GlassChip href="?filter=branding">Branding</GlassChip>
            <GlassChip href="?filter=ai">AI</GlassChip>
          </div>
        </Container>
      </Section>
    </main>
  );
}

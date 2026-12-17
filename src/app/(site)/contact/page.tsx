import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InquiryForm } from "@/components/sections/InquiryForm";

export const instant = false;

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  return (
    <Section labelledBy="contact-title">
      <Container className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <SectionHeading
          eyebrow="Project inquiry"
          title="Tell us what you're imagining."
          id="contact-title"
        />
        <InquiryForm preselected={service} />
      </Container>
    </Section>
  );
}

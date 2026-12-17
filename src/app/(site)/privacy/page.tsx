import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export default function PrivacyPage() {
  return (
    <Section>
      <Container>
        <h1 className="text-h1">Privacy Policy</h1>
        <p className="text-accent mt-4 text-xs font-semibold tracking-[0.18em] uppercase">
          Draft privacy copy — agency/legal approval required
        </p>
        <h2 className="text-h3 mt-10">Information we collect</h2>
        <p className="text-text-muted mt-4 max-w-2xl">
          If you submit a project inquiry, we may collect the contact details,
          business information, project description, budget, timeline, and links
          you choose to provide.
        </p>
        <h2 className="text-h3 mt-10">How information is used</h2>
        <p className="text-text-muted mt-4 max-w-2xl">
          Inquiry information is used to review and respond to your request. Do
          not submit sensitive personal, financial, confidential, or password
          information.
        </p>
      </Container>
    </Section>
  );
}

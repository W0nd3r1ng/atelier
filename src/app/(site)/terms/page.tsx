import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export default function TermsPage() {
  return (
    <Section>
      <Container>
        <h1 className="text-h1">Terms and Conditions</h1>
        <h2 className="text-h3 mt-10">TODO(legal)</h2>
        <p className="text-text-muted mt-4">
          The agency must supply approved terms text before publication.
        </p>
      </Container>
    </Section>
  );
}

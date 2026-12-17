import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Wordmark } from "@/components/brand/Wordmark";
import { navItems } from "@/config/nav";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-bg border-t border-white/10">
      <Container className="grid gap-10 py-16 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Wordmark />
          <p className="text-text-muted mt-4 max-w-sm text-sm leading-7">
            Creative thinking. Intelligent execution. Digital experiences that
            move businesses forward.
          </p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-col gap-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-text-muted hover:text-text text-sm"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="text-text-muted text-sm">
          <p>{siteConfig.name}</p>
          <div className="mt-4 flex gap-4">
            <Link href="/privacy" className="hover:text-text">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-text">
              Terms
            </Link>
          </div>
        </div>
      </Container>
      <Container className="text-text-muted flex border-t border-white/10 py-6 text-xs">
        © 2026 ATELIER
      </Container>
    </footer>
  );
}

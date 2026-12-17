import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center">
      <Container className="text-center">
        <p className="text-accent text-sm">404</p>
        <h1 className="text-h1 mt-4">Nothing found here.</h1>
        <Link
          href="/"
          className="rounded-pill bg-accent text-obsidian mt-8 inline-flex min-h-11 items-center px-6"
        >
          Return home
        </Link>
      </Container>
    </main>
  );
}

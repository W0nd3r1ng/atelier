import { notFound } from "next/navigation";
import { features } from "@/config/features";

export default function IntelligencePage() {
  if (features.intelligence === "off") notFound();
  // Phase 5 preview shell — no AI answers or server requests.
  return (
    <main className="grid min-h-[70vh] place-items-center px-5">
      <section className="glass-strong glass-glow max-w-2xl p-8 text-center md:p-12">
        <p className="label">Preview · launching soon</p>
        <h1 className="text-h1 mt-5">Meet ATELIER Intelligence.</h1>
        <p className="text-text-muted mt-5">
          Your digital creative consultant is being prepared.
        </p>
      </section>
    </main>
  );
}

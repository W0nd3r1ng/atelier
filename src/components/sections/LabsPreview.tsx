"use client";

import Link from "next/link";
import type { Mode } from "@/config/features";
import { AmbientGlow } from "@/components/ui/AmbientGlow";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Section } from "@/components/ui/Section";

export function LabsPreview({ mode }: { mode: Mode }) {
  const preview = mode === "preview";

  return (
    <Section
      className="bg-surface overflow-hidden"
      labelledBy="labs-preview-title"
    >
      <AmbientGlow size="38rem" x="50%" y="48%" opacity={0.16} />
      <Container className="relative">
        <div className="max-w-3xl">
          <p className="label mb-5">ATELIER Labs</p>
          <h2 id="labs-preview-title" className="text-h2 font-semibold">
            Ideas become{" "}
            <span className="font-accent text-blush">experiences.</span>
          </h2>
          <p className="text-text-muted mt-5 max-w-2xl text-lg">
            Explore the intersection of creativity, technology, and intelligent
            systems.
          </p>
        </div>

        <div className="relative mt-12 min-h-[34rem] md:min-h-[38rem]">
          <GlassPanel className="absolute top-0 left-0 z-20 w-[78%] p-5 md:left-[8%] md:w-[46%]">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">AI Studio</p>
              <span className="label">{preview ? "Preview" : "Live"}</span>
            </div>
            <div className="mt-5 space-y-3" aria-label="AI Studio demo preview">
              <div className="ml-auto w-3/4 rounded-2xl rounded-br-md border border-white/10 bg-white/5 p-3 text-xs">
                Demo preview
              </div>
              <div className="bg-elevated text-text-muted w-4/5 rounded-2xl rounded-bl-md p-3 text-xs">
                Demo preview
              </div>
            </div>
          </GlassPanel>

          <GlassPanel
            variant="strong"
            className="absolute top-[8rem] right-0 z-10 w-[58%] p-5 md:right-[5%] md:w-[42%]"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">Data Studio</p>
              <span className="label">Demo data</span>
            </div>
            <div
              className="mt-5 flex h-32 items-end gap-2"
              aria-label="Decorative demo dashboard"
            >
              {[35, 58, 44, 72, 64, 88, 76].map((height, index) => (
                <div
                  key={index}
                  className="bg-accent/60 flex-1 rounded-t-sm"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </GlassPanel>

          <GlassPanel className="absolute bottom-0 left-[8%] z-30 w-[46%] p-4 md:left-[19%] md:w-[28%]">
            <p className="text-sm font-semibold">Commerce Lab</p>
            <div className="mt-4 aspect-[4/3] rounded-xl bg-[linear-gradient(135deg,var(--color-elevated),var(--color-rose))]" />
            <span className="glass rounded-pill mt-3 inline-flex px-3 py-2 text-xs">
              Cart · 0
            </span>
          </GlassPanel>

          <GlassPanel
            variant="strong"
            className="absolute right-[8%] bottom-[3rem] z-30 w-[42%] p-5 md:right-[18%] md:w-[32%]"
          >
            <p className="text-sm font-semibold">Automation Lab</p>
            <div
              className="relative mt-5 flex h-32 items-center justify-between"
              aria-label="Decorative automation workflow"
            >
              <div className="labs-workflow-line absolute top-1/2 right-[12%] left-[12%] border-t border-dashed border-white/30" />
              {["A", "B", "C"].map((node) => (
                <span
                  key={node}
                  className="glass grid h-12 w-12 place-items-center rounded-full text-xs"
                >
                  {node}
                </span>
              ))}
            </div>
          </GlassPanel>
        </div>

        <div className="mt-10">
          {preview ? (
            <Button href="/contact">Start a project</Button>
          ) : (
            <Link
              href="/labs/automation-lab"
              className="text-accent text-sm font-semibold"
            >
              Explore live demonstrations →
            </Link>
          )}
        </div>
      </Container>
    </Section>
  );
}

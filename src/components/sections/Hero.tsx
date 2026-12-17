"use client";

import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { fadeUp, stagger } from "@/lib/motion";
import { AmbientGlow } from "@/components/ui/AmbientGlow";
import { GridLines } from "@/components/ui/GridLines";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { PointerGlow } from "@/components/ui/PointerGlow";
import type { Project } from "@/types/content";
import Link from "next/link";

export function HeroArtwork() {
  return (
    <div
      aria-label="Abstract chrome and glass sculpture"
      role="img"
      className="pointer-events-none relative min-h-[25rem] w-full md:min-h-[32rem]"
    >
      <AmbientGlow
        size="38rem"
        x="58%"
        y="42%"
        opacity={0.28}
        className="-z-10"
      />
      <GridLines className="opacity-20" />
      <div className="absolute inset-[8%_2%_8%_8%]">
        <div className="hero-sculpture absolute inset-[12%] rounded-full">
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_32%_24%,rgba(255,255,255,.78),rgba(255,192,218,.26)_12%,rgba(255,79,163,.18)_38%,rgba(21,19,25,.94)_68%,rgba(11,10,13,.98)_100%)] shadow-[inset_-24px_-32px_60px_rgba(11,10,13,.9),0_30px_90px_rgba(255,79,163,.18)]" />
          <div className="absolute inset-[8%_-18%] rotate-[28deg] rounded-[50%] border border-white/20 bg-[conic-gradient(from_180deg,rgba(255,255,255,.03),rgba(255,79,163,.42),rgba(255,255,255,.06),rgba(255,192,218,.24),rgba(255,255,255,.03)] shadow-[0_0_42px_rgba(255,79,163,.12)]" />
          <div className="absolute top-[18%] left-[26%] h-[8%] w-[18%] -rotate-12 rounded-full bg-[linear-gradient(90deg,transparent,rgba(255,255,255,.8),transparent)] blur-[1px]" />
          <div className="absolute right-[14%] bottom-[12%] h-[18%] w-[38%] rounded-[50%] bg-[radial-gradient(ellipse,rgba(255,79,163,.28),transparent_68%)]" />
        </div>
        <div className="absolute bottom-[8%] left-[20%] h-[8%] w-[58%] rounded-[50%] bg-[radial-gradient(ellipse,rgba(255,79,163,.24),transparent_68%)]" />
      </div>
    </div>
  );
}

export function Hero({
  featuredProjects = [],
}: {
  featuredProjects?: Project[];
}) {
  const reduceMotion = useReducedMotion();
  const featured = featuredProjects[0];

  return (
    <section className="bg-bg relative isolate min-h-[min(100svh,56rem)] overflow-hidden">
      <AmbientGlow size="48rem" x="78%" y="38%" opacity={0.22} />

      <Container className="relative grid min-h-[min(100svh,56rem)] items-center gap-8 pt-8 pb-16 lg:grid-cols-12 lg:gap-12 lg:pt-12 lg:pb-16">

        {/* LEFT: HERO GLASS CARD */}
        <PointerGlow className="hero-glass relative z-10 lg:col-span-7 lg:w-[150%] lg:-translate-x-50">
          <motion.div
            initial={reduceMotion ? false : "hidden"}
            animate={reduceMotion ? undefined : "visible"}
            variants={stagger}
            className="p-6 sm:p-8 lg:p-10"
          >
            <motion.p variants={fadeUp} className="label mb-4">
              INDEPENDENT CREATIVE &amp; TECHNOLOGY STUDIO
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="text-mega max-w-[10ch] leading-[0.88] font-semibold"
            >
              Ideas, <span className="font-accent text-blush">crafted</span>{" "}
              into impact.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-text-muted mt-5 max-w-xl text-base lg:text-lg leading-7"
            >
              We create brands, digital experiences, and intelligent solutions
              that move businesses forward.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-7 flex flex-wrap gap-3"
            >
              <Button href="/work" size="lg">
                Explore our work
              </Button>

              <Button href="/studio" variant="secondary" size="lg">
                Discover the studio
              </Button>
            </motion.div>
          </motion.div>
        </PointerGlow>

        {/* RIGHT: ARTWORK */}
        <motion.div
          initial={reduceMotion ? false : "hidden"}
          animate={reduceMotion ? undefined : "visible"}
          variants={fadeUp}
          className="relative z-0 min-w-0 lg:col-span-5 lg:col-start-8 lg:translate-x-50"
        >
          <div className="relative">
            <HeroArtwork />

            {featured ? (
              <Link
                href={`/work/${featured.slug}`}
                className="absolute bottom-[12%] left-0 z-20 block w-[17rem]"
              >
                <GlassPanel glow className="p-4">
                  <div className="flex items-center justify-between">
                    <span className="label">Featured · 01/03</span>
                    <span aria-hidden="true" className="text-accent">↗</span>
                  </div>

                  <p className="mt-3 font-semibold">
                    {featured.clientName}
                  </p>

                  <p className="text-text-muted mt-1 text-xs">
                    {featured.categories[0]?.replaceAll("-", " ")}
                  </p>

                  {featured.isPlaceholder ? (
                    <p className="text-accent mt-2 text-xs">
                      PLACEHOLDER
                    </p>
                  ) : null}
                </GlassPanel>
              </Link>
            ) : (
              <GlassPanel className="absolute bottom-[12%] left-0 z-20 w-[17rem] p-4">
                <span className="label">
                  Selected work — coming soon
                </span>
              </GlassPanel>
            )}
          </div>
        </motion.div>

      </Container>
    </section>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navItems } from "@/config/nav";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Wordmark } from "@/components/brand/Wordmark";

export function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="min-h-11 px-3 md:hidden"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
      >
        Menu
      </button>
      <dialog
        ref={dialogRef}
        className="glass-strong text-text m-0 h-full max-h-none w-full max-w-none border-0 md:hidden"
        onClose={() => triggerRef.current?.focus()}
      >
        <div className="flex min-h-dvh flex-col p-5">
          <div className="flex items-center justify-between">
            <Wordmark />
            <button
              type="button"
              className="min-h-11 px-3"
              onClick={() => dialogRef.current?.close()}
            >
              Close
            </button>
          </div>
          <nav aria-label="Mobile navigation" className="mt-16 flex flex-col">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-white/10 py-5 text-3xl"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Button
            href="/contact"
            className="mt-8"
            onClick={() => dialogRef.current?.close()}
          >
            Start a project
          </Button>
        </div>
      </dialog>
    </>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    if (!sentinelRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setSolid(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={sentinelRef} className="h-px" />
      <header
        className={`sticky z-50 transition-[top,left,right,margin,border-radius,box-shadow,background] ${
          solid
            ? "bg-graphite/85 top-4 mx-4 overflow-hidden rounded-2xl border border-white/12 shadow-[0_24px_60px_-24px_rgba(0,0,0,.7)] backdrop-blur-[24px]"
            : "top-0 border-b border-transparent bg-transparent"
        }`}
      >
        <Container className="flex h-20 items-center justify-between">
          <Link href="/" aria-label="ATELIER home">
            <Wordmark />
          </Link>
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {navItems.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`border-b-2 py-2 text-sm ${active ? "border-accent text-text" : "text-text-muted border-transparent"}`}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="hidden md:block">
            <Button href="/contact" size="sm">
              Start a project
            </Button>
          </div>
          <MobileMenu />
        </Container>
      </header>
    </>
  );
}

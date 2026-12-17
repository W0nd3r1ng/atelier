"use client";

import Link from "next/link";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="grid min-h-dvh place-items-center px-5 text-center">
      <div>
        <h1 className="text-h1">Something went wrong.</h1>
        <button
          type="button"
          onClick={reset}
          className="rounded-pill mt-8 min-h-11 border border-white/20 px-6"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-pill bg-accent text-obsidian ml-3 inline-flex min-h-11 items-center px-6"
        >
          Return home
        </Link>
      </div>
    </main>
  );
}

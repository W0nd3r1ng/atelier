export function Wordmark({ className = "" }: { className?: string }) {
  return (
    // PLACEHOLDER — pending logo approval
    <span
      className={`font-display text-lg font-semibold tracking-[0.24em] ${className}`}
    >
      ATELIER<span className="text-accent">.</span>
    </span>
  );
}

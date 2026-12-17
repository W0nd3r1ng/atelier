export function Monogram({ className = "" }: { className?: string }) {
  return (
    // PLACEHOLDER — pending logo approval
    <svg
      aria-label="ATELIER monogram"
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M16 3 28 29h-6l-2-5h-8l-2 5H4L16 3Zm0 9.2-2.7 7h5.4L16 12.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

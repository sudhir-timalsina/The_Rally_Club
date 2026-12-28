import { cn } from "@/lib/utils";

/** Padel court seen from above: the brand's line motif. Decorative only. */
export function CourtLines({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 200 400"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={cn("pointer-events-none absolute", className)}
    >
      <rect x="1" y="1" width="198" height="398" />
      {/* net, service lines, centre line */}
      <path d="M1 200H199M1 61H199M1 339H199M100 61V339" />
      <circle cx="128" cy="126" r="6" />
    </svg>
  );
}

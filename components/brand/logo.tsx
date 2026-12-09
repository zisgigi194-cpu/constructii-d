import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Mark: two columns, one beam, one foundation.
 * The foundation is the only yellow part: everything stands on it.
 */
export function Mark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect x="0" y="2" width="32" height="6" fill="currentColor" />
      <rect x="4" y="8" width="7" height="17" fill="currentColor" />
      <rect x="21" y="8" width="7" height="17" fill="currentColor" />
      <rect x="0" y="26" width="32" height="6" fill="var(--signal)" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Mark className="size-7 lg:size-8" />
      <span className="text-[1.25rem] leading-none font-bold uppercase tracking-[0.04em] lg:text-[1.5rem]">
        {site.name}
      </span>
    </span>
  );
}

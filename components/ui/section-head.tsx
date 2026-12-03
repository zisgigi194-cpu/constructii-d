import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Section head drawn like a plan title block: axis bubble, mono code, rule, heading. */
export function SectionHead({
  axis,
  label,
  title,
  aside,
  className,
}: {
  axis: string;
  label: string;
  title: ReactNode;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-8 lg:grid-cols-12 lg:items-end", className)}>
      <div className="lg:col-span-8">
        <div className="mb-6 flex items-center gap-4 lg:mb-8">
          <span className="axis" data-fade>
            {axis}
          </span>
          <span className="type-label text-muted" data-fade data-delay="0.1">
            {label}
          </span>
          <span className="h-px flex-1 bg-line-strong" data-draw data-delay="0.1" />
        </div>
        <h2 className="type-h2" data-split>
          {title}
        </h2>
      </div>
      {aside && (
        <div className="type-lead text-muted lg:col-span-4 lg:pb-2" data-fade data-delay="0.2">
          {aside}
        </div>
      )}
    </div>
  );
}

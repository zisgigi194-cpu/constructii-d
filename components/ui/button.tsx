import Link from "next/link";
import type { ReactNode } from "react";
import { Arrow } from "./icons";
import { cn } from "@/lib/utils";

type Variant = "signal" | "ghost";
type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: "md" | "sm";
  /** Full-width bar with the arrow inline after the label. */
  band?: boolean;
  icon?: ReactNode;
  className?: string;
  external?: boolean;
};

const variantClass: Record<Variant, string> = { signal: "", ghost: "btn-ghost" };

/** Square button with an arrow block. Hover: fill slides in from the left, arrow nudges forward. */
export function Btn({ href, children, variant = "signal", size = "md", band, icon, className, external }: Props) {
  const cls = cn("btn", variantClass[variant], size === "sm" && "btn-sm", band && "btn-band", className);
  const inner = (
    <>
      <span className="btn-label">{children}</span>
      <span className="btn-arrow">{icon ?? <Arrow />}</span>
    </>
  );
  if (external || href.startsWith("tel:") || href.startsWith("mailto:"))
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener" } : {})}>
        {inner}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

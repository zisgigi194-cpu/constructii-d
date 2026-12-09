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
  icon?: ReactNode;
  className?: string;
  external?: boolean;
};

const variantClass: Record<Variant, string> = { signal: "", ghost: "btn-ghost" };

/** Square button with an arrow block. Hover: fill slides in from the left, arrow nudges forward. */
export function Btn({ href, children, variant = "signal", size = "md", icon, className, external }: Props) {
  const cls = cn("btn", variantClass[variant], size === "sm" && "btn-sm", className);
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

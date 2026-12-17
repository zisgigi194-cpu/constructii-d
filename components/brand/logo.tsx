import Image from "next/image";
import { cn } from "@/lib/utils";

type Size = "bar" | "footer";

/**
 * Emblem + wordmark is ~5.6:1. Width is set directly: a global img rule
 * forces max-width 100%, so a max-width utility would not cap it.
 * Narrower in the bar once the nav and the offer button share the row.
 */
const frame: Record<Size, string> = {
  bar: "h-auto w-[min(48vw,12rem)] object-contain object-left lg:w-44 xl:w-48 2xl:w-60",
  footer: "h-auto w-[min(100%,15rem)] object-contain object-left sm:w-[min(100%,18rem)]",
};

/**
 * Client logo: yellow/black emblem, black wordmark. Drawn for a light ground:
 * keep it on paper (#f2f0eb). Black type there is ~17:1; on asphalt it vanishes.
 * MAGNICONST_logo_web.svg is the client's MAGNICONST_logo.svg with the viewBox
 * cropped to the artwork (the original carries ~40% empty margin).
 * alt is empty because the parent link names the destination.
 */
export function Logo({ size = "bar", className }: { size?: Size; className?: string }) {
  return (
    <Image
      src="/MAGNICONST_logo/MAGNICONST_logo_web.svg"
      alt=""
      width={1479}
      height={266}
      unoptimized
      className={cn(frame[size], className)}
    />
  );
}

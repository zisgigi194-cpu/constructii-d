import Image from "next/image";
import { cn } from "@/lib/utils";

type Size = "bar" | "footer";

/**
 * Cut-out wordmark is ~10:1. Width is set directly: a global img rule
 * forces max-width 100%, so a max-width utility would not cap it.
 * Narrower in the bar once the nav and the offer button share the row.
 */
const frame: Record<Size, string> = {
  bar: "h-auto w-[min(52vw,13rem)] object-contain object-left lg:w-48 xl:w-52 2xl:w-80",
  footer: "h-auto w-[min(100%,16rem)] object-contain object-left sm:w-[min(100%,20rem)]",
};

/**
 * Client wordmark: black type, yellow roof. The file already includes the name.
 * alt is empty because the parent link names the destination.
 */
export function Logo({ size = "bar", className }: { size?: Size; className?: string }) {
  return (
    <Image
      src="/MAGNICONST_logo/MAGNICONST_decupat.svg"
      alt=""
      width={1491}
      height={147}
      unoptimized
      className={cn(frame[size], className)}
    />
  );
}

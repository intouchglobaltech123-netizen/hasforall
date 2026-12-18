import Image from "next/image";

/**
 * The academy's own logo, unchanged. `public/logo.webp` is the picture the owner sent on
 * 18 December 2026 with its white surround made clear. It needs a light background.
 */
export function Logo({ className = "h-10" }: { className?: string }) {
  return <Image src="/logo.webp" alt="" width={1006} height={336} unoptimized loading="eager" className={`w-auto max-w-none ${className}`} />;
}

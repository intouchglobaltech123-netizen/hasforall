import Image from "next/image";

/**
 * The academy's own logo, unchanged. `public/logo.svg` holds the file the owner sent
 * (186 by 63 pixels), so do not show it much wider than that. It needs a light background.
 */
export function Logo({ className = "h-10" }: { className?: string }) {
  return <Image src="/logo.svg" alt="" width={186} height={63} unoptimized loading="eager" className={`w-auto max-w-none ${className}`} />;
}

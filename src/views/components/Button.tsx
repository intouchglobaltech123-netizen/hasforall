import Link from "next/link";
import type { ReactNode } from "react";

const styles = {
  primary: "bg-blue text-white hover:bg-blue-deep",
  ink: "bg-ink text-white hover:bg-blue-deep",
  outline: "border border-ink/25 text-ink hover:bg-ink hover:text-white",
  light: "bg-white text-ink hover:bg-sky",
};
const base =
  "inline-flex min-h-[3.25rem] items-center justify-center rounded-full px-6 py-2 text-center text-[1.0625rem] font-semibold leading-tight transition-colors";

type ButtonLinkProps = {
  href: string;
  variant?: keyof typeof styles;
  className?: string;
  children: ReactNode;
};

export const buttonClass = (variant: keyof typeof styles = "primary") => `${base} ${styles[variant]}`;

/** External addresses get a plain anchor; pages on this site use client navigation. */
export function ButtonLink({ href, variant = "primary", className = "", children }: ButtonLinkProps) {
  const classes = `${buttonClass(variant)} ${className}`;
  return /^(https?:|mailto:|tel:)/.test(href) ? (
    <a href={href} className={classes}>
      {children}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

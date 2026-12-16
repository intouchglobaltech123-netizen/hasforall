import type { CSSProperties } from "react";
import { headlineEms } from "@/lib/headline";

const sizes = {
  /** Only the opening of the home page. */
  hero: "8rem",
  /** The title of a page. */
  page: "5.5rem",
  /** A section of a page. */
  section: "4.5rem",
  /** A section that shares its row or sits in a panel. */
  panel: "3.5rem",
  /** The name of one thing in a list. */
  item: "2.75rem",
  small: "2.25rem",
};

type HeadlineProps = {
  as?: "h1" | "h2" | "h3";
  id?: string;
  size?: keyof typeof sizes;
  /** Space around it, and its width in a flexible row. */
  className?: string;
  children: string;
};

/**
 * A heading that stays on one line: its type size shrinks to the space it has.
 * `.headline` in globals.css does the sizing.
 */
export function Headline({ as: Tag = "h2", id, size = "section", className = "", children }: HeadlineProps) {
  return (
    <div className={`headline ${className}`} style={{ "--ems": headlineEms(children), "--largest": sizes[size] } as CSSProperties}>
      <Tag id={id}>{children}</Tag>
    </div>
  );
}

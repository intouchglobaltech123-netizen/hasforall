import type { ReactNode } from "react";
import { Headline } from "./Headline";

export function PageIntro({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="shell pb-10 pt-32 md:pb-16 md:pt-44">
      <Headline as="h1" size="page">
        {title}
      </Headline>
      {children && <div className="mt-5 max-w-[62ch] text-xl leading-relaxed text-ink-soft">{children}</div>}
    </div>
  );
}

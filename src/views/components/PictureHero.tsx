import Image from "next/image";
import type { ReactNode } from "react";
import { Headline } from "./Headline";

/** A framed, full-width opening with a rendered picture behind the words. On an upright tablet the picture sits below them. */
export function PictureHero({ title, picture, actions, children }: { title: string; picture: "about" | "products" | "services"; actions?: ReactNode; children: ReactNode }) {
  return (
    <section className="p-2 md:p-2.5">
      <div className="relative flex min-h-[min(64rem,calc(100svh-1.25rem))] flex-col overflow-hidden rounded-[1.75rem] sm:tall:min-h-0 sm:tall:rounded-none">
        <div className="absolute inset-0 sm:tall:relative sm:tall:inset-auto sm:tall:order-2 sm:tall:mx-[calc(var(--side)-0.625rem)] sm:tall:aspect-[16/11] sm:tall:overflow-hidden sm:tall:rounded-[1.75rem]">
        <Image src={`/scenes/${picture}-wide.webp`} alt="" fill priority sizes="100vw" className="object-cover object-[70%_100%] max-sm:tall:hidden" />
        <Image src={`/scenes/${picture}-tall.webp`} alt="" fill sizes="100vw" className="hidden object-cover object-bottom max-sm:tall:block" />
        </div>
        <div className="shell-framed relative pb-12 pt-28 lg:pt-30">
          <Headline as="h1" size="page" className="max-sm:[&>*]:text-[2.75rem]! max-sm:[&>*]:leading-[0.96]!">
            {title}
          </Headline>
          <div className="mt-5 max-w-[34ch] wide:max-w-[min(34ch,32vw)] text-lg leading-snug lg:text-xl">{children}</div>
          {actions && <div className="mt-6 flex flex-wrap gap-2">{actions}</div>}
        </div>
      </div>
    </section>
  );
}

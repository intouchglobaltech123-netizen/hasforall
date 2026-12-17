import Image from "next/image";
import type { PageController } from "@/controllers/page.controller";
import { site } from "@/models/site.model";
import { EnquiryForm } from "@/views/components/EnquiryForm";
import { Headline } from "@/views/components/Headline";
import { Icon } from "@/views/components/Icon";
import { lightGlass } from "@/views/components/SceneHero";

export function ContactView({ canDeliver, startingMessage }: ReturnType<typeof PageController.contact>) {
  const details = [
    { icon: "phone", label: "Call", text: site.phone, href: site.phoneHref },
    { icon: "clock", label: "Office hours", text: site.hours },
    { icon: "mail", label: "Email", text: site.email, href: `mailto:${site.email}` },
    { icon: "pin", label: "Visit", text: site.address.join(", "), href: site.mapUrl },
  ] as const;
  return (
    <section className="p-2 pb-12 md:p-2.5 md:pb-16">
      <div className="relative overflow-hidden rounded-[1.75rem] bg-[#fdd7c0]">
        <Image src="/scenes/contact.webp" alt="" fill priority sizes="100vw" className="object-cover object-[0%_100%] max-lg:hidden" />
        <div className="relative grid gap-8 px-2 pb-2 pt-28 sm:px-[calc(var(--side)-0.625rem)] lg:min-h-[min(54rem,calc(100svh-1.25rem))] lg:grid-cols-[1fr_minmax(0,30rem)] lg:gap-14 lg:pb-12 lg:pt-32 xl:grid-cols-[1fr_minmax(0,34rem)]">
          <div className="max-sm:px-3">
            <Headline as="h1" size="hero">
              Contact
            </Headline>
            <address className="mt-6 not-italic lg:mt-8">
              <ul className="grid gap-2 sm:grid-cols-2">
                {details.map((detail) => {
                  const body = (
                    <>
                      <Icon name={detail.icon} className="size-5 shrink-0 text-blue" />
                      <span className="sr-only">{detail.label}: </span>
                      <span className={`min-w-0 font-semibold leading-snug tracking-[-0.02em] wrap-anywhere ${detail.icon === "pin" ? "text-[0.9375rem]" : ""}`}>{detail.text}</span>
                    </>
                  );
                  const tile = `flex h-full items-center gap-3 rounded-3xl px-4 py-3.5 ${lightGlass}`;
                  return (
                    <li key={detail.label} className={detail.icon === "pin" || detail.icon === "mail" ? "sm:col-span-2" : ""}>
                      {"href" in detail ? (
                        <a href={detail.href} className={`${tile} transition-colors hover:bg-white`}>
                          {body}
                        </a>
                      ) : (
                        <div className={tile}>{body}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </address>
          </div>
          <section className="self-center rounded-[1.75rem] bg-white p-5 shadow-[0_30px_70px_-40px_rgb(11_16_32/0.5)] sm:p-8" aria-labelledby="write">
            <Headline id="write" size="small" className="mb-5">
              Send a question
            </Headline>
            <EnquiryForm canDeliver={canDeliver} startingMessage={startingMessage} />
          </section>
        </div>
      </div>
    </section>
  );
}

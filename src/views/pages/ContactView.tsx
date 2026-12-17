import Image from "next/image";
import type { PageController } from "@/controllers/page.controller";
import { site } from "@/models/site.model";
import { EnquiryForm } from "@/views/components/EnquiryForm";
import { Headline } from "@/views/components/Headline";
import { Icon } from "@/views/components/Icon";

export function ContactView({ canDeliver, startingMessage }: ReturnType<typeof PageController.contact>) {
  const details = [
    { icon: "phone", label: "Call", text: site.phone, href: site.phoneHref },
    { icon: "mail", label: "Email", text: site.email, href: `mailto:${site.email}` },
    { icon: "clock", label: "Office hours", text: site.hours },
    { icon: "pin", label: "Visit", text: site.address.join(", "), href: site.mapUrl },
  ] as const;
  return (
    <div className="grid gap-2 p-2 pb-12 md:min-h-[calc(100svh-1.25rem)] md:grid-cols-2 md:p-2.5 md:pb-16">
      {/* The card carries on the backdrop of the picture at its foot. */}
      <section className="flex flex-col overflow-hidden rounded-[1.75rem] bg-[#d1fae6]" aria-labelledby="contact">
        <div className="px-[calc(var(--side)-0.5rem)] pt-28 md:px-8 lg:pl-[calc(var(--side)-0.625rem)] lg:pr-10 lg:pt-32">
          <Headline as="h1" id="contact" size="page">
            Contact
          </Headline>
          <address className="mt-6 not-italic">
            <ul>
              {details.map((detail) => {
                const body = (
                  <>
                    <Icon name={detail.icon} className="mt-0.5 size-5 shrink-0 text-blue" />
                    <span className="sr-only">{detail.label}: </span>
                    <span className="min-w-0 font-semibold leading-snug tracking-[-0.015em] wrap-anywhere">{detail.text}</span>
                  </>
                );
                return (
                  <li key={detail.label}>
                    {"href" in detail ? (
                      <a href={detail.href} className="flex items-start gap-3.5 py-2.5 underline-offset-4 hover:underline">
                        {body}
                      </a>
                    ) : (
                      <div className="flex items-start gap-3.5 py-2.5">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </address>
        </div>
        <div className="relative mt-4 aspect-[8/5] md:aspect-auto md:min-h-72 md:flex-1">
          <Image src="/scenes/contact.webp" alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover [mask-image:linear-gradient(transparent,black_25%)]" />
        </div>
      </section>
      <section className="flex flex-col justify-center rounded-[1.75rem] bg-mist px-5 py-10 sm:px-8 md:pt-24 lg:pl-12 lg:pr-[calc(var(--side)-0.625rem)]" aria-labelledby="write">
        <Headline id="write" size="small" className="mb-5">
          Send a question
        </Headline>
        <EnquiryForm canDeliver={canDeliver} startingMessage={startingMessage} />
      </section>
    </div>
  );
}

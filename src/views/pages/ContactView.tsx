import type { PageController } from "@/controllers/page.controller";
import { site } from "@/models/site.model";
import { EnquiryForm } from "@/views/components/EnquiryForm";
import { Headline } from "@/views/components/Headline";
import { Icon } from "@/views/components/Icon";

export function ContactView({ canDeliver, startingMessage }: ReturnType<typeof PageController.contact>) {
  const details = [
    { icon: "phone", label: "Call", text: site.phone, href: site.phoneHref },
    { icon: "clock", label: "Office hours", text: site.hours },
    { icon: "mail", label: "Email", text: site.email, href: `mailto:${site.email}` },
    { icon: "pin", label: "Visit", text: site.address.join(", "), href: site.mapUrl },
  ] as const;
  return (
    <section className="p-2 pb-12 md:p-2.5 md:pb-16">
      <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-linear-160 from-[#8fcbff] via-[#b5deff] to-[#dcf1ff]">
        {/* Only light on a blue sky: wide, soft rings around a bright centre. */}
        <div aria-hidden="true" className="absolute -left-40 top-1/2 -z-10 size-[70rem] -translate-y-1/2 rounded-full bg-white/20 max-lg:hidden" />
        <div aria-hidden="true" className="absolute -left-10 top-1/2 -z-10 size-[46rem] -translate-y-1/2 rounded-full bg-white/25 max-lg:hidden" />
        <div className="grid gap-8 px-2 pb-2 pt-28 sm:px-[calc(var(--side)-0.625rem)] sm:pb-10 lg:min-h-[min(54rem,calc(100svh-1.25rem))] lg:grid-cols-[1fr_minmax(0,30rem)] lg:content-center lg:gap-10 lg:pb-12 xl:grid-cols-[1fr_minmax(0,34rem)]">
          <div className="flex flex-col">
            <Headline as="h1" size="hero" className="max-sm:px-3">
              Contact
            </Headline>
            <address className="mt-6 grow not-italic lg:mt-8">
              <ul className="grid h-full gap-2 sm:grid-cols-2 sm:gap-3">
                {details.map((detail) => {
                  const wide = detail.icon === "pin" || detail.icon === "mail";
                  const body = (
                    <>
                      <span className={`grid size-12 shrink-0 place-items-center rounded-2xl ${detail.icon === "clock" || detail.icon === "mail" ? "bg-sun text-ink" : "bg-blue text-white"}`}>
                        <Icon name={detail.icon} className="size-5.5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[0.9375rem] leading-snug text-ink-soft">{detail.label}</span>
                        <span className={`mt-1 block font-semibold leading-snug tracking-[-0.02em] wrap-anywhere ${detail.icon === "pin" ? "text-[1.0625rem]" : "text-[1.125rem] xl:text-xl"}`}>{detail.text}</span>
                      </span>
                    </>
                  );
                  const card = `flex h-full gap-4 rounded-3xl bg-white p-4 shadow-[0_24px_50px_-36px_rgb(20_64_196/0.55)] sm:p-5 ${wide ? "items-center" : "items-center sm:flex-col sm:items-start sm:justify-between"}`;
                  return (
                    <li key={detail.label} className={wide ? "sm:col-span-2" : ""}>
                      {"href" in detail ? (
                        <a href={detail.href} data-tilt className={card}>
                          {body}
                        </a>
                      ) : (
                        <div data-tilt className={card}>
                          {body}
                        </div>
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

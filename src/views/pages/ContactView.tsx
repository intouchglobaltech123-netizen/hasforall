import type { PageController } from "@/controllers/page.controller";
import { site } from "@/models/site.model";
import { EnquiryForm } from "@/views/components/EnquiryForm";
import { Headline } from "@/views/components/Headline";
import { Icon } from "@/views/components/Icon";
import { PageIntro } from "@/views/components/PageIntro";
import { TopicPicture } from "@/views/components/TopicPicture";

export function ContactView({ canDeliver, startingMessage }: ReturnType<typeof PageController.contact>) {
  const details = [
    { icon: "phone", label: "Call", text: site.phone, href: site.phoneHref },
    { icon: "mail", label: "Email", text: site.email, href: `mailto:${site.email}` },
    { icon: "clock", label: "Office hours", text: site.hours },
    { icon: "pin", label: "Visit", text: site.address.join(", "), href: site.mapUrl },
  ] as const;
  return (
    <>
      <PageIntro title="Contact the academy">
        <p>Ask about a course, a workshop for your team or school, or help with your account.</p>
      </PageIntro>

      <div className="inset-panel mb-20 grid gap-2 md:mb-28 md:gap-3 md:grid-cols-[1.1fr_1fr]">
        <section className="rounded-[1.75rem] bg-mist p-5 sm:p-8 md:max-lg:p-6 xl:p-10" aria-labelledby="write">
          <Headline id="write" size="small" className="mb-6">
            Send a question
          </Headline>
          <EnquiryForm canDeliver={canDeliver} startingMessage={startingMessage} />
        </section>

        {/* The card carries on the backdrop of the picture at its foot. */}
        <section data-tilt className="flex flex-col overflow-hidden rounded-[1.75rem] bg-[#6a96f3]" aria-labelledby="reach">
          <div className="p-5 pb-0 sm:p-8 sm:pb-0 md:max-lg:p-6 md:max-lg:pb-0 xl:p-10 xl:pb-0">
            <Headline id="reach" size="small">
              Call, write or visit
            </Headline>
            <address className="mt-5 not-italic">
              <ul>
                {details.map((detail) => {
                  const body = (
                    <>
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-blue transition-colors group-hover:bg-ink group-hover:text-white">
                        <Icon name={detail.icon} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[0.9375rem] leading-tight text-ink/80">{detail.label}</span>
                        <span className="block text-[1.0625rem] font-semibold leading-snug tracking-[-0.02em] wrap-anywhere max-[22.5rem]:text-[0.9375rem]">{detail.text}</span>
                      </span>
                    </>
                  );
                  const row = "flex items-center gap-4 py-3";
                  return (
                    <li key={detail.label} className="border-t border-ink/15 first:border-t-0">
                      {"href" in detail ? (
                        <a href={detail.href} className={`group ${row}`}>
                          {body}
                        </a>
                      ) : (
                        <div className={row}>{body}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </address>
          </div>
          <div className="relative min-h-64 flex-1 [mask-image:linear-gradient(transparent,black_30%)]">
            <TopicPicture id="year" sizes="(min-width: 768px) 45vw, 100vw" className="object-[50%_78%]" />
          </div>
        </section>
      </div>
    </>
  );
}

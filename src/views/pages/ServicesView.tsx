import Image from "next/image";
import type { PageController } from "@/controllers/page.controller";
import { ButtonLink } from "@/views/components/Button";
import { Headline } from "@/views/components/Headline";
import { Icon } from "@/views/components/Icon";
import { ServicePicker } from "@/views/components/ServicePicker";
import { SplitHero } from "@/views/components/SplitHero";

const sessionPictures = ["clarity", "healing", "tarot"];

export function ServicesView({ groups, sessions }: ReturnType<typeof PageController.services>) {
  return (
    <>
      <SplitHero title="Services" picture="/scenes/services.webp" colour="#ffefc7">
        <p>Training for groups, and private sessions for one person at a time.</p>
      </SplitHero>

      <section className="shell pt-16 md:pt-24" aria-labelledby="groups">
        <Headline id="groups" size="panel" className="mb-6 md:mb-10">
          Who is it for?
        </Headline>
        <ServicePicker groups={groups} />
      </section>

      <section id="sessions" className="shell scroll-mt-8 py-16 md:py-28" aria-labelledby="sessions-title">
        <Headline id="sessions-title" size="panel">
          One-to-one sessions
        </Headline>
        <ul className="mt-6 grid items-start gap-3 md:mt-10 md:grid-cols-3 lg:gap-4">
          {sessions.map((session, index) => (
            <li key={session.title} data-tilt className="overflow-hidden rounded-[1.75rem] bg-mist">
              <div className="relative aspect-[8/5]">
                <Image src={`/services/${sessionPictures[index]}.webp`} alt="" fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
              </div>
              <div className="p-5 lg:p-6">
                <Headline as="h3" size="small">
                  {session.title}
                </Headline>
                <details className="group mt-3 border-y border-line">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 font-semibold [&::-webkit-details-marker]:hidden">
                    What it covers
                    <Icon name="chevron" className="size-4 text-ink-soft transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="text-left leading-snug text-ink-soft">{session.summary}</p>
                  <ul className="list-disc space-y-1 py-4 pl-5 leading-snug">
                    {session.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </details>
                <ButtonLink href={session.bookUrl} className="mt-5 w-full">
                  Book on WhatsApp
                </ButtonLink>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-left text-base text-ink-soft">
          These sessions are for personal growth. They do not replace care from a doctor or a mental health professional.
        </p>
      </section>
    </>
  );
}

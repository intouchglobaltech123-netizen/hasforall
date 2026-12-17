import Image from "next/image";
import type { PageController } from "@/controllers/page.controller";
import { site } from "@/models/site.model";
import { ButtonLink } from "@/views/components/Button";
import { Headline } from "@/views/components/Headline";
import { PictureHero } from "@/views/components/PictureHero";
import { TickList } from "@/views/components/TickList";

/** Each card continues the pale backdrop of its picture, so the two read as one. */
const groupColours: Record<string, string> = {
  companies: "#dfd8ff",
  colleges: "#ffddc7",
  schools: "#ccf2e1",
  academy: "#faeac0",
};
const sessionPictures = ["clarity", "healing", "tarot"];

export function ServicesView({ groups, sessions }: ReturnType<typeof PageController.services>) {
  return (
    <>
      <PictureHero
        title="Training and private sessions"
        picture="services"
        actions={
          <>
            <ButtonLink href="#groups">
              For groups
            </ButtonLink>
            <ButtonLink href="#sessions" variant="light">
              For one person
            </ButtonLink>
          </>
        }
      >
        <p className="text-left">The academy trains, coaches, consults and counsels.</p>
      </PictureHero>

      <section id="groups" className="scroll-mt-4 pt-16 md:pt-24" aria-labelledby="groups-title">
        <div className="shell">
          <Headline id="groups-title">Programmes for groups</Headline>
        </div>
        <ul className="inset-panel mt-8 grid gap-2 md:mt-12 md:grid-cols-2 md:gap-4">
          {groups.map((group) => (
              <li
                key={group.id}
                id={group.id}
                data-tilt
                className="flex scroll-mt-28 flex-col overflow-hidden rounded-[1.75rem]"
                style={{ backgroundColor: groupColours[group.id] }}
              >
                <div className="relative aspect-[8/5] shrink-0 [mask-image:linear-gradient(black_80%,transparent)]">
                  <Image src={`/services/${group.id}.webp`} alt="" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-6 pt-2 lg:p-8 lg:pt-2">
                  <Headline as="h3" size="small">
                    {group.title}
                  </Headline>
                  <p className="mt-2 text-left text-lg leading-snug text-ink/80">{group.summary}</p>
                  <ul className="mb-7 mt-5 flex flex-wrap gap-1.5">
                    {group.programmes.map((programme) => (
                      <li key={programme} className="rounded-2xl bg-white/80 px-3.5 py-1.5 text-[0.9375rem] font-medium leading-snug">
                        {programme}
                      </li>
                    ))}
                  </ul>
                  <ButtonLink href={`/contact?programme=${group.id}`} className="mt-auto self-start">
                    Ask about these
                  </ButtonLink>
                </div>
              </li>
          ))}
        </ul>
      </section>

      <section id="sessions" className="scroll-mt-4 pt-20 md:pt-32" aria-labelledby="sessions-title">
        <div className="shell">
          <Headline id="sessions-title">One-to-one sessions</Headline>
        </div>
        <ul className="inset-panel mt-8 grid gap-2 md:mt-12 md:gap-4 lg:grid-cols-3">
          {sessions.map((session, index) => (
            <li key={session.title} data-tilt className="flex flex-col overflow-hidden rounded-[1.75rem] bg-mist">
              <div className="relative aspect-[8/5] shrink-0 md:max-lg:aspect-[5/2]">
                <Image src={`/services/${sessionPictures[index]}.webp`} alt="" fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-6 2xl:p-8">
                <Headline as="h3" size="small">
                  {session.title}
                </Headline>
                <p className="mt-2.5 text-left leading-snug text-ink-soft">{session.summary}</p>
                <TickList items={session.points} className="mb-7 mt-5 border-t border-line pt-5 font-medium [--tick:var(--color-sky)]" />
                <ButtonLink href={session.bookUrl} className="mt-auto w-full">
                  Book on WhatsApp
                </ButtonLink>
              </div>
            </li>
          ))}
        </ul>
        <p className="shell mt-5 text-left text-base text-ink-soft">
          These sessions are for personal growth. They do not replace care from a doctor or a mental health professional.
        </p>
      </section>

      <section className="inset-panel my-16 flex flex-col items-start gap-7 rounded-[1.75rem] bg-[#faeac0] px-6 py-10 md:my-24 lg:flex-row lg:items-center lg:justify-between lg:px-10 lg:py-12" aria-labelledby="ask">
        <div className="w-full min-w-0 lg:flex-1">
          <Headline id="ask" size="small">
            Not sure which one fits?
          </Headline>
          <p className="mt-2 text-left text-lg leading-snug text-ink/80">Tell the academy who it is for, and when.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <ButtonLink href="/contact">
            Ask the academy
          </ButtonLink>
          <ButtonLink href={site.phoneHref} variant="light">
            Call {site.phone}
          </ButtonLink>
        </div>
      </section>
    </>
  );
}

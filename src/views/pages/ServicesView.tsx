import Image from "next/image";
import Link from "next/link";
import type { PageController } from "@/controllers/page.controller";
import { ButtonLink } from "@/views/components/Button";
import { Headline } from "@/views/components/Headline";
import { Icon } from "@/views/components/Icon";
import { SceneHero } from "@/views/components/SceneHero";

/** Each session card continues the backdrop of its picture. */
const sessionLooks = [
  { picture: "clarity", colour: "#fcded3" },
  { picture: "healing", colour: "#d2f8f8" },
  { picture: "tarot", colour: "#fddef0" },
];

export function ServicesView({ groups, sessions }: ReturnType<typeof PageController.services>) {
  return (
    <>
      <SceneHero title="Services" lead="Training for groups, and private sessions for one person at a time." picture="/scenes/services.webp" colour="#fcf6c6">
        <div className="flex flex-wrap gap-2">
          <ButtonLink href="#groups">For groups</ButtonLink>
          <ButtonLink href="#sessions" variant="light">
            For one person
          </ButtonLink>
        </div>
      </SceneHero>

      <section id="groups" className="shell scroll-mt-10 pt-16 md:pt-24" aria-labelledby="groups-title">
        <Headline id="groups-title">Training for groups</Headline>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 md:mt-12 xl:grid-cols-4">
          {groups.map((group) => (
            <li key={group.id}>
              <Link href={`/contact?programme=${group.id}`} data-tilt className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-mist">
                <div className="relative aspect-[8/5] w-full overflow-hidden">
                  <Image src={`/services/${group.id}.webp`} alt="" fill sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.06]" />
                </div>
                <div className="flex flex-1 flex-col p-5 2xl:p-6">
                  <span className="text-[1.375rem] font-semibold leading-[1.1] tracking-[-0.03em] text-balance">{group.title}</span>
                  <span className="mt-1.5 leading-snug text-ink-soft">{group.summary}</span>
                  <ul className="mb-6 mt-4 text-base leading-snug">
                    {group.programmes.map((programme) => (
                      <li key={programme} className="border-t border-line py-2">
                        {programme}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto flex items-center justify-between rounded-full bg-sky py-2.5 pl-5 pr-4 font-semibold text-blue-deep transition-colors group-hover:bg-blue group-hover:text-white">
                    Ask about these
                    <Icon name="chevron" className="size-4 -rotate-90 transition-transform motion-safe:group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="sessions" className="shell scroll-mt-10 py-20 md:py-32" aria-labelledby="sessions-title">
        <Headline id="sessions-title">One-to-one sessions</Headline>
        <ul className="mt-8 grid gap-3 md:mt-12 lg:grid-cols-3">
          {sessions.map((session, index) => (
            <li key={session.title} data-tilt className="flex flex-col overflow-hidden rounded-[1.75rem] max-lg:sm:grid max-lg:sm:grid-cols-2" style={{ backgroundColor: sessionLooks[index].colour }}>
              <div className="flex flex-1 flex-col p-6 2xl:p-8">
                <Headline as="h3" size="small">
                  {session.title}
                </Headline>
                <p className="mt-3 text-left leading-snug">{session.summary}</p>
                <ul className="mb-6 mt-5 flex flex-wrap gap-1.5">
                  {session.points.map((point) => (
                    <li key={point} className="rounded-2xl bg-white/70 px-3 py-1.5 text-[0.9375rem] font-medium leading-snug">
                      {point}
                    </li>
                  ))}
                </ul>
                <ButtonLink href={session.bookUrl} className="mt-auto self-start">
                  Book on WhatsApp
                </ButtonLink>
              </div>
              <div className="relative aspect-[8/5] shrink-0 max-lg:sm:aspect-auto">
                <Image src={`/services/${sessionLooks[index].picture}.webp`} alt="" fill sizes="(min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw" className="object-cover lg:[mask-image:linear-gradient(transparent,black_22%)] max-sm:[mask-image:linear-gradient(transparent,black_22%)]" />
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

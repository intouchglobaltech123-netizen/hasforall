import type { PageController } from "@/controllers/page.controller";
import type { TopicId } from "@/models/topic.model";
import { ButtonLink } from "@/views/components/Button";
import { Headline } from "@/views/components/Headline";
import { PageIntro } from "@/views/components/PageIntro";
import { TickList } from "@/views/components/TickList";
import { TopicPicture } from "@/views/components/TopicPicture";

/** The picture for each group, and the colour of its backdrop so that the card continues it. */
const looks: { picture: TopicId; colour: string; dark?: boolean }[] = [
  { picture: "work", colour: "#273e6a", dark: true },
  { picture: "habits", colour: "#f0c08e" },
  { picture: "family", colour: "#5cbc94" },
  { picture: "teach", colour: "#dddfe1" },
];
const sessionPictures: TopicId[] = ["mind", "energy", "soul"];

export function ServicesView({ groups, sessions }: ReturnType<typeof PageController.services>) {
  return (
    <>
      <PageIntro title="Training and private sessions">
        <p>
          The academy trains, coaches, consults and counsels. Programmes run for groups, and sessions
          are for one person at a time.
        </p>
      </PageIntro>

      <div className="inset-panel grid gap-2 md:grid-cols-2 md:gap-3">
        {groups.map((group, index) => {
          const { picture, colour, dark = false } = looks[index];
          return (
            <section
              key={group.id}
              id={group.id}
              data-tilt
              aria-labelledby={`${group.id}-title`}
              className={`flex flex-col overflow-hidden rounded-[1.75rem] ${dark ? "on-dark text-white" : ""}`}
              style={{ backgroundColor: colour }}
            >
              {/* The picture takes up what a shorter list leaves, so both cards in a row end level. */}
              <div className="relative min-h-56 flex-1 [mask-image:linear-gradient(black_72%,transparent)] lg:min-h-64">
                <TopicPicture id={picture} sizes="(min-width: 768px) 45vw, 100vw" className="object-center" />
              </div>
              <div className="px-6 pb-8 pt-1 lg:px-9 lg:pb-9">
                <Headline id={`${group.id}-title`} size="item">
                  {group.title}
                </Headline>
                <p className={`mt-2 text-lg leading-snug ${dark ? "text-white/80" : "text-ink/80"}`}>{group.summary}</p>
                <TickList
                  items={group.programmes}
                  dark={dark}
                  className={`mt-5 gap-x-6 border-t pt-5 font-medium 2xl:grid-cols-2 ${dark ? "border-white/20" : "border-ink/15"}`}
                />
              </div>
            </section>
          );
        })}
      </div>

      <section className="on-dark inset-panel mt-2 flex flex-col items-start gap-6 rounded-[1.75rem] bg-blue px-6 py-9 text-white md:mt-3 md:flex-row md:items-center md:justify-between lg:px-9" aria-labelledby="ask">
        <div className="w-full min-w-0 md:flex-1">
          <Headline id="ask" size="small">
            Want one for your team or school?
          </Headline>
          <p className="mt-2 text-lg leading-snug text-white/85">Tell the academy who it is for and when.</p>
        </div>
        <ButtonLink href="/contact" variant="light" className="shrink-0">
          Ask for a programme
        </ButtonLink>
      </section>

      <section className="inset-panel py-16 md:py-24" aria-labelledby="sessions">
        <div className="max-md:px-3">
          <Headline id="sessions">One-to-one sessions</Headline>
        </div>
        <div className="mt-8 grid gap-2 md:mt-10 md:grid-cols-2 md:gap-3">
          {sessions.map((session, index) => {
            // Two side by side; an odd one at the end lies across both columns.
            const across = index === sessions.length - 1 && index % 2 === 0;
            return (
              <article
                key={session.title}
                data-tilt
                className={`flex flex-col overflow-hidden rounded-[1.75rem] bg-mist ${across ? "md:col-span-2 md:grid md:grid-cols-2 md:gap-x-3" : ""}`}
              >
                <div className={`relative h-56 shrink-0 lg:h-64 ${across ? "md:h-auto lg:h-auto" : ""}`}>
                  <TopicPicture id={sessionPictures[index]} sizes="(min-width: 768px) 45vw, 100vw" className="object-[50%_58%]" />
                </div>
                <div className={`flex flex-1 flex-col p-6 lg:p-9 ${across ? "md:pl-4 lg:pl-6" : ""}`}>
                  <Headline as="h3" size="small">
                    {session.title}
                  </Headline>
                  <p className="mt-2.5 text-lg leading-snug text-ink-soft">{session.summary}</p>
                  <TickList items={session.points} className="mb-7 mt-5 border-t border-ink/10 pt-5 font-medium [--tick:var(--color-sky)]" />
                  <ButtonLink href={session.bookUrl} className="mt-auto w-full">
                    Book on WhatsApp
                  </ButtonLink>
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-6 max-w-[68ch] text-base max-md:px-3 text-ink-soft">
          These sessions are for personal growth. They do not replace care from a doctor or a mental
          health professional.
        </p>
      </section>
    </>
  );
}

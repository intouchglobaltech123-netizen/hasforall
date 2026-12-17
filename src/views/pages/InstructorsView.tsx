import type { PageController } from "@/controllers/page.controller";
import { plural } from "@/lib/format";
import { site } from "@/models/site.model";
import { ButtonLink } from "@/views/components/Button";
import { Headline } from "@/views/components/Headline";
import { TeamPanels } from "@/views/components/TeamPanels";

type Instructor = ReturnType<typeof PageController.instructors>[number];

/** Two courses can share a name in different series; the second one then goes by its series. */
function linksFor({ name, courses, courseCount }: Instructor) {
  if (courses.length === 0) return [{ href: `/courses?instructor=${encodeURIComponent(name)}`, label: `See ${plural(courseCount, "course")}` }];
  return courses.map((course, index) => ({
    href: `/courses/${course.slug}`,
    label: courses.findIndex((other) => other.title === course.title) === index ? course.title : (course.subtitle?.split(" with ")[0] ?? course.title),
  }));
}

export function InstructorsView({ instructors }: { instructors: Instructor[] }) {
  return (
    <>
      <section className="p-2 md:p-2.5">
        <div className="rounded-[1.75rem] bg-[linear-gradient(160deg,#ffd9cc,#ffeee4_45%,#e6dfff)] pb-3 lg:pb-12">
          <div className="shell-framed pb-8 pt-28 lg:flex lg:items-end lg:justify-between lg:gap-10 lg:pb-10 lg:pt-36">
            <Headline as="h1" size="hero" className="lg:max-w-[60%]">
              Instructors
            </Headline>
            <p className="mt-3 text-left text-xl leading-snug lg:mb-2 lg:text-2xl">The five people behind the courses</p>
          </div>
          <div className="px-3 sm:px-[calc(var(--side)-0.625rem)]">
            <TeamPanels team={instructors.map((person) => ({ name: person.name, role: person.role, bio: person.bio, photo: person.photo, links: linksFor(person) }))} />
          </div>
        </div>
      </section>

      <section className="shell flex flex-col items-start gap-5 py-14 md:flex-row md:items-center md:justify-between md:py-24" aria-labelledby="teach">
        <div className="w-full md:flex-1">
          <Headline id="teach" size="panel">
            Teach on HASforall
          </Headline>
          <p className="mt-2 text-left text-xl text-ink-soft">Build your own course and earn from it.</p>
        </div>
        <ButtonLink href={site.teach}>Sign up as an instructor</ButtonLink>
      </section>
    </>
  );
}

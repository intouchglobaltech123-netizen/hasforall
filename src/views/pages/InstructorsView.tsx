import Link from "next/link";
import type { PageController } from "@/controllers/page.controller";
import { plural } from "@/lib/format";
import type { Course } from "@/models/course.model";
import { site } from "@/models/site.model";
import { Book } from "@/views/components/Book";
import { ButtonLink } from "@/views/components/Button";
import { Headline } from "@/views/components/Headline";
import { Icon } from "@/views/components/Icon";
import { Portrait } from "@/views/components/Portrait";
import { Price } from "@/views/components/Price";
import { TopicPicture } from "@/views/components/TopicPicture";

type Instructor = ReturnType<typeof PageController.instructors>[number];

const anchor = (person: Instructor) => person.name.toLowerCase().replace(/[^a-z]+/g, "-");

/** The founder stands in the middle of the group, and the others step down on both sides. */
const standing = [3, 1, 0, 2, 4];
const shapes = ["aspect-square!", "aspect-[8/9]!", "", "aspect-[8/9]!", "aspect-square!"];

/** The courses someone teaches, each with its book. */
function CourseLinks({ courses, className = "" }: { courses: Course[]; className?: string }) {
  return (
    <ul className={className}>
      {courses.map((course) => (
        <li key={course.id} className="border-t border-line">
          <Link href={`/courses/${course.slug}`} className="book-link group flex min-h-20 items-center gap-4 py-2.5">
            <span className="w-10 shrink-0 [&_.book-back]:shadow-[0_3px_9px_rgb(12_27_61/0.3)]!">
              <Book course={course} />
            </span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block font-semibold tracking-[-0.02em] group-hover:text-blue">{course.title}</span>
              <span className="mt-0.5 block text-[0.9375rem] text-ink-soft">
                {/* The series tells apart two courses that have the same name. */}
                {course.subtitle?.includes(" with ") && `${course.subtitle.split(" with ")[0]}, `}
                {plural(course.lessons, "lesson")}
                {course.language === "Tamil" && ", in Tamil"}
              </span>
            </span>
            <Price price={course.price} className="shrink-0" />
            <Icon name="chevron" className="size-4 shrink-0 -rotate-90 text-ink-soft transition-transform motion-safe:group-hover:translate-x-1" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function InstructorsView({ instructors }: { instructors: Instructor[] }) {
  const [founder, ...coaches] = instructors;
  return (
    <>
      <section className="p-2 md:p-2.5">
        <div className="on-dark overflow-hidden rounded-[1.75rem] bg-ink text-white">
          <div className="shell-framed pt-28 lg:pt-32">
            <Headline as="h1" size="page">
              Meet your instructors
            </Headline>
            <p className="mt-4 max-w-[46ch] text-left text-lg leading-snug text-white/80 lg:text-xl">
              Five coaches teach on HASforall, led by the academy&rsquo;s founder, Dr. Poorani.
            </p>
            <ul className="mt-10 grid grid-cols-5 items-end gap-1.5 sm:gap-3 lg:mt-14 lg:gap-4">
              {standing.map((index, place) => {
                const person = instructors[index];
                return (
                  <li key={person.name}>
                    <a href={`#${anchor(person)}`} data-tilt className="group relative block rounded-t-2xl sm:rounded-t-3xl">
                      <Portrait name={person.name} photo={person.photo} className={`rounded-b-none max-sm:rounded-t-2xl max-sm:[&>span]:text-2xl ${shapes[place]}`} />
                      <span className="absolute inset-x-3 bottom-3 hidden rounded-full bg-white px-3 py-1.5 text-center text-[0.9375rem] font-semibold leading-tight text-ink transition-colors group-hover:bg-sun lg:block">
                        {person.name.replace("Josephine Philip", "Josephine")}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <section id={anchor(founder)} className="inset-panel mt-14 scroll-mt-24 rounded-[1.75rem] bg-mist p-5 sm:p-8 md:mt-20 md:grid md:grid-cols-[12rem_1fr] md:gap-8 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-12 lg:p-10" aria-label={founder.name}>
        <div data-tilt className="self-start max-md:w-36">
          <Portrait name={founder.name} photo={founder.photo} />
        </div>
        <div className="min-w-0 max-md:mt-6">
          <Headline size="item">{founder.name}</Headline>
          <p className="mt-1 text-left text-xl leading-snug text-ink-soft">{founder.role}</p>
          <p className="mt-4 text-left">{founder.bio}</p>
          <CourseLinks courses={founder.topCourses} className="mt-6 xl:grid xl:grid-cols-2 xl:gap-x-8" />
          <div className="mt-6 flex flex-wrap gap-2">
            <ButtonLink href={`/courses?instructor=${encodeURIComponent(founder.name)}`}>See all {plural(founder.courseCount, "course")}</ButtonLink>
            <ButtonLink href="/services#sessions" variant="outline">
              One-to-one sessions
            </ButtonLink>
          </div>
        </div>
      </section>

      <ul className="inset-panel mt-2 grid gap-2 md:mt-4 md:gap-4 lg:grid-cols-2">
        {coaches.map((person) => (
          <li key={person.name} id={anchor(person)} className="flex min-w-0 scroll-mt-24 flex-col rounded-[1.75rem] bg-mist p-5 sm:p-8">
            <div className="flex items-center gap-5 sm:gap-6">
              <div data-tilt className="w-28 shrink-0 sm:w-36">
                <Portrait name={person.name} photo={person.photo} />
              </div>
              <div className="min-w-0 flex-1">
                <Headline size="small">{person.name}</Headline>
                <p className="mt-1.5 text-left text-lg leading-snug text-ink-soft">{person.role}</p>
              </div>
            </div>
            <p className="mb-6 mt-5 text-left">{person.bio}</p>
            <CourseLinks courses={person.courses} className="mt-auto" />
          </li>
        ))}
      </ul>

      <section className="inset-panel my-16 overflow-hidden rounded-[1.75rem] bg-[#dddfe1] md:my-24 md:grid md:grid-cols-[1.2fr_1fr] md:items-center" aria-labelledby="teach">
        <div className="px-6 py-10 lg:px-10 lg:py-14">
          <Headline id="teach" size="item">
            Teach on HASforall
          </Headline>
          <p className="mt-2 text-left text-lg text-ink/80">Build your own course and earn from it.</p>
          <ButtonLink href={site.teach} className="mt-6">
            Sign up as an instructor
          </ButtonLink>
        </div>
        <div className="relative h-56 md:h-full md:min-h-72 md:[mask-image:linear-gradient(90deg,transparent,black_25%)] max-md:[mask-image:linear-gradient(transparent,black_25%)]">
          <TopicPicture id="teach" sizes="(min-width: 768px) 40vw, 100vw" className="object-[50%_64%]" />
        </div>
      </section>
    </>
  );
}

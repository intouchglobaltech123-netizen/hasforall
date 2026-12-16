import Link from "next/link";
import type { PageController } from "@/controllers/page.controller";
import { plural } from "@/lib/format";
import { site } from "@/models/site.model";
import { ButtonLink } from "@/views/components/Button";
import { Headline } from "@/views/components/Headline";
import { PageIntro } from "@/views/components/PageIntro";
import { Portrait } from "@/views/components/Portrait";

export function InstructorsView({ instructors }: { instructors: ReturnType<typeof PageController.instructors> }) {
  return (
    <>
      <PageIntro title="Instructors">
        <p>Five coaches teach on HASforall, led by the academy&rsquo;s founder, Dr. Poorani.</p>
      </PageIntro>
      <ul className="shell pb-20">
        {instructors.map((person) => (
          <li key={person.name} className="grid gap-6 border-t border-line py-10 sm:grid-cols-[12rem_1fr] sm:gap-10 lg:grid-cols-[16rem_1fr] lg:gap-16 lg:py-14">
            <Portrait name={person.name} photo={person.photo} className="w-40 sm:w-full" />
            <div className="max-w-[62ch]">
              <Headline size="small">{person.name}</Headline>
              <p className="mt-1 text-xl text-ink-soft">{person.role}</p>
              <p className="mt-4">{person.bio}</p>
              {person.courses.length > 0 ? (
                <ul className="mt-4">
                  {person.courses.map((course) => (
                    <li key={course.id}>
                      <Link href={`/courses/${course.slug}`} className="inline-block py-1 font-semibold underline decoration-blue decoration-2 underline-offset-4 hover:text-blue">
                        {course.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <Link
                  href={`/courses?instructor=${encodeURIComponent(person.name)}`}
                  className="mt-4 inline-block py-1 font-semibold underline decoration-blue decoration-2 underline-offset-4 hover:text-blue"
                >
                  See {plural(person.courseCount, "course")} by {person.name}
                </Link>
              )}
            </div>
          </li>
        ))}
      </ul>
      <section className="inset-panel mb-20 rounded-[1.75rem] bg-mist md:mb-28">
        <div className="flex flex-col items-start gap-6 px-5 py-12 sm:px-10 lg:px-14 md:flex-row md:items-center md:justify-between">
          <div className="w-full md:flex-1">
            <Headline size="small">Teach on HASforall</Headline>
            <p className="mt-2 text-ink-soft">Build your own course and earn from it.</p>
          </div>
          <ButtonLink href={site.teach}>Sign up as an instructor</ButtonLink>
        </div>
      </section>
    </>
  );
}

import type { ProgrammeController } from "@/controllers/programme.controller";
import { ButtonLink } from "@/views/components/Button";
import { CourseTile } from "@/views/components/CourseTile";
import { Headline } from "@/views/components/Headline";
import { Shelf } from "@/views/components/Shelf";
import { YearJourney } from "@/views/components/YearJourney";

export function ProgrammeView({ parts, earlier }: ReturnType<typeof ProgrammeController.year2026>) {
  return (
    <>
      <YearJourney parts={parts} />
      <section className="py-20 md:py-28" aria-labelledby="earlier">
        <div className="shell flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
          <Headline id="earlier" className="min-w-0 flex-1 basis-80">
            More 365-day programmes
          </Headline>
          <ButtonLink href="/courses?topic=year" variant="outline">
            See all of them
          </ButtonLink>
        </div>
        <Shelf label="programmes" className="mt-10 md:mt-14">
          {earlier.map((course) => (
            <li key={course.id} className="w-[70vw] max-w-72 shrink-0 snap-start lg:w-auto lg:max-w-none">
              <CourseTile course={course} heading="h3" />
            </li>
          ))}
        </Shelf>
      </section>
    </>
  );
}

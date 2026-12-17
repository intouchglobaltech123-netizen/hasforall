import Link from "next/link";
import { plural } from "@/lib/format";
import type { Course } from "@/models/course.model";
import { Book } from "./Book";
import { Price } from "./Price";

export function CourseTile({ course, heading: Heading = "h2" }: { course: Course; heading?: "h2" | "h3" }) {
  return (
    <article data-tilt className="book-link relative flex flex-col">
      <div data-tilt-face className="rounded-3xl bg-mist px-[16%] py-[11%]">
        <Book course={course} />
      </div>
      <Heading className="mt-4 text-xl leading-tight sm:text-[1.375rem]">
        <Link href={`/courses/${course.slug}`} className="after:absolute after:inset-0 hover:underline">
          {course.title}
        </Link>
      </Heading>
      {course.subtitle && <p className="mt-1 text-base leading-snug text-ink-soft">{course.subtitle}</p>}
      <p className="mt-1.5 text-base leading-snug text-ink-soft">
        {plural(course.lessons, "lesson")}
        {course.language === "Tamil" && ", in Tamil"}
      </p>
      <Price price={course.price} originalPrice={course.originalPrice} className="mt-1" />
    </article>
  );
}

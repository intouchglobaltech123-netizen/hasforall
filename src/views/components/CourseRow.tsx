import Link from "next/link";
import { formatPrice, plural } from "@/lib/format";
import type { Course } from "@/models/course.model";
import { TopicModel } from "@/models/topic.model";
import { Book } from "./Book";
import { Icon } from "./Icon";

/** One course in the list: the book, then its details, then what it costs. */
export function CourseRow({ course }: { course: Course }) {
  const topic = TopicModel.find(course.topic);
  const { price, originalPrice } = course;
  const saving = originalPrice && originalPrice > price ? Math.round((1 - price / originalPrice) * 100) : 0;
  const facts = [plural(course.lessons, "lesson"), course.level, course.language];

  return (
    <article data-tilt className="book-link group relative grid grid-cols-[6.5rem_1fr] gap-x-4 gap-y-3 border-b border-line py-5 sm:grid-cols-[9.5rem_1fr] sm:gap-x-6 md:grid-cols-[10.5rem_1fr_auto] md:gap-x-8 md:py-6">
      <div data-tilt-face className="self-start rounded-3xl bg-mist px-[14%] py-[10%] transition-colors group-hover:bg-sky max-md:row-span-2">
        <Book course={course} />
      </div>

      <div className="min-w-0">
        <h2 className="text-lg leading-tight sm:text-[1.375rem]">
          <Link href={`/courses/${course.slug}`} className="after:absolute after:inset-0 group-hover:text-blue">
            {course.title}
          </Link>
        </h2>
        {course.subtitle && <p className="mt-1 text-left leading-snug text-ink-soft">{course.subtitle}</p>}
        <ul className="mt-2.5 flex flex-wrap gap-1 text-[0.875rem] sm:gap-1.5 font-medium">
          {facts.map((fact) => (
            <li key={fact} className="rounded-full bg-mist px-3 py-1 max-sm:px-2 max-sm:py-0.5 max-sm:text-[0.8125rem]">
              {fact}
            </li>
          ))}
        </ul>
        {course.instructor && (
          <p className="mt-2.5 text-left text-[0.9375rem] text-ink-soft">
            Taught by <span className="font-medium text-ink">{course.instructor}</span>
          </p>
        )}
        <p className="mt-2.5 flex flex-wrap items-center gap-x-6 gap-y-0 text-[0.9375rem] font-medium max-sm:hidden">
          <Link href={`/courses?topic=${course.topic}`} className="relative z-10 flex items-center gap-2 py-1 text-blue underline-offset-4 hover:underline">
            <span className="size-2.5 rounded-full ring-1 ring-ink/15" style={{ backgroundColor: topic.cover }} />
            More in {topic.name}
          </Link>
          <Link href={`/contact?course=${course.slug}`} className="relative z-10 py-1 text-blue underline-offset-4 hover:underline">
            Ask a question
          </Link>
        </p>
      </div>

      <div className="max-md:col-start-2 md:w-40 md:text-right">
        <p className="flex flex-wrap items-baseline gap-x-2.5 text-left md:justify-end">
          {saving > 0 && (
            <span className="text-xl font-medium tracking-[-0.02em] text-red sm:text-2xl">
              <span className="sr-only">You save </span>
              <span aria-hidden="true">-</span>
              {saving}%
            </span>
          )}
          <span className="text-xl font-semibold tracking-[-0.03em] sm:text-2xl">{formatPrice(price)}</span>
        </p>
        {saving > 0 && originalPrice && (
          <p className="mt-0.5 text-left text-[0.9375rem] text-ink-soft md:text-right">
            Original price: <s>{formatPrice(originalPrice)}</s>
          </p>
        )}
        {/* The title's link already covers the whole row, so this is only its visible button. */}
        <span aria-hidden="true" className="mt-3 inline-flex h-10 max-md:hidden items-center gap-1.5 rounded-full bg-ink px-4 text-[0.9375rem] font-semibold text-white transition-colors group-hover:bg-blue">
          See course
          <Icon name="chevron" className="size-3.5 -rotate-90" />
        </span>
      </div>
    </article>
  );
}

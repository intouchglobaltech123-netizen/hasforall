import Link from "next/link";
import type { CourseController } from "@/controllers/course.controller";
import { plural } from "@/lib/format";
import { buttonClass } from "@/views/components/Button";
import { CourseFilters } from "@/views/components/CourseFilters";
import { CourseTile } from "@/views/components/CourseTile";
import { PageIntro } from "@/views/components/PageIntro";

export function CoursesView({ query, courses, total, nextShow, topics, categories }: ReturnType<typeof CourseController.list>) {
  const topic = topics.find((item) => item.id === query.topic);
  const more = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) if (value) more.set(key === "search" ? "q" : key, value);
  if (nextShow) more.set("show", String(nextShow));

  return (
    <>
      <PageIntro title={topic?.name ?? "Courses"}>
        <p>Each course is shown as a book. The thicker the book, the more lessons it has.</p>
      </PageIntro>
      <div className="shell pb-24">
        <CourseFilters query={query} topics={topics} categories={categories} />
        <p role="status" className="mt-5 font-semibold">
          {total === 0 ? "No courses match" : plural(total, "course")}
          {query.instructor && ` by ${query.instructor}`}
        </p>
        {total === 0 ? (
          <div className="mt-4 max-w-[50ch]">
            <p className="text-ink-soft">Try a shorter search, or remove a filter.</p>
            <Link href="/courses" className={`mt-6 ${buttonClass()}`}>
              Show all courses
            </Link>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-y-14">
            {courses.map((course) => (
              <CourseTile key={course.id} course={course} />
            ))}
          </div>
        )}
        {nextShow && (
          <div className="mt-14 text-center">
            <p className="mb-4 text-ink-soft">
              Showing {courses.length} of {total}
            </p>
            <Link href={`/courses?${more}`} scroll={false} className={buttonClass("outline")}>
              Show more courses
            </Link>
          </div>
        )}
      </div>
    </>
  );
}

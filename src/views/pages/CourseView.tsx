import Link from "next/link";
import type { CourseController } from "@/controllers/course.controller";
import { formatPrice, plural } from "@/lib/format";
import { ButtonLink } from "@/views/components/Button";
import { CourseTile } from "@/views/components/CourseTile";
import { Book } from "@/views/components/Book";
import { Headline } from "@/views/components/Headline";
import { Price } from "@/views/components/Price";
import { CourseBook } from "@/views/three/CourseBook";

type CourseData = NonNullable<ReturnType<typeof CourseController.detail>>;

export function CourseView({ course, detail, topic, related, bundles }: CourseData) {
  const facts = [
    ["Lessons", String(course.lessons)],
    ["Level", course.level],
    ["Language", course.language],
    ["Access", "Lifetime"],
    ...(course.instructor ? [["Created by", course.instructor]] : []),
    ["Category", course.category],
    ["Last updated", course.updated],
  ];
  return (
    <>
      <div className="lg:grid lg:min-h-svh lg:grid-cols-2 lg:gap-x-12 lg:px-[var(--side)] 2xl:gap-x-16">
        <figure className="relative h-[calc(80vw+4rem)] max-h-[34rem] min-h-88 p-2 md:px-[var(--side)] lg:sticky lg:top-0 lg:h-svh lg:max-h-none lg:px-0 lg:pb-6 lg:pt-22">
          <div className="relative size-full overflow-hidden rounded-[1.75rem] bg-mist">
          <div className="absolute inset-x-0 bottom-0 top-16 lg:top-0">
          <CourseBook
            title={course.title}
            lessons={course.lessons}
            picture={course.picture}
            look={{ id: topic.id, cover: topic.cover, onCover: topic.onCover, accents: topic.accents }}
            fallback={
              <div className="absolute inset-0 m-auto h-fit w-2/5">
                <Book course={course} />
              </div>
            }
          />
          </div>
          </div>
        </figure>

        <div className="flex flex-col justify-center px-5 py-10 md:px-[var(--side)] lg:px-0 lg:pb-16 lg:pt-28">
          <nav aria-label="Breadcrumb" className="text-base">
            <Link href="/courses" className="py-1 underline underline-offset-4 hover:text-blue">
              Courses
            </Link>
            <span aria-hidden="true" className="mx-2 text-ink-soft">
              /
            </span>
            <Link href={`/courses?topic=${topic.id}`} className="py-1 underline underline-offset-4 hover:text-blue">
              {topic.name}
            </Link>
          </nav>
          <Headline as="h1" size="section" className="mt-5">
            {course.title}
          </Headline>
          {course.subtitle && <p className="mt-3 text-xl leading-snug text-ink-soft sm:text-2xl">{course.subtitle}</p>}
          <Price price={course.price} originalPrice={course.originalPrice} className="mt-6 text-3xl" />
          {detail && <p className="mt-5 max-w-[48ch] text-xl leading-snug">{detail.summary}</p>}
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href={course.url}>{course.price === 0 ? "Start for free" : "Enrol on hasforall.com"}</ButtonLink>
            <ButtonLink href={`/contact?course=${course.slug}`} variant="outline">
              Ask a question
            </ButtonLink>
          </div>
          {detail?.introUrl && (
            <a href={detail.introUrl} className="mt-4 self-start py-1 font-semibold underline decoration-blue decoration-2 underline-offset-4 hover:text-blue">
              Register for the introduction session
            </a>
          )}
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-base text-ink-soft">{label}</dt>
                <dd className="font-semibold leading-snug">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 max-w-[56ch] border-t border-line pt-6">
            <h2 className="text-xl tracking-normal">Before you enrol</h2>
            <p className="mt-2 text-ink-soft">
              {course.price > 0 && "You pay through Razorpay, and the course opens once payment succeeds. "}
              Digital courses are not refunded after access is given, and results differ from person to
              person. See the{" "}
              <Link href="/policies/refunds" className="underline underline-offset-4 hover:text-blue">
                refund policy
              </Link>
              .
            </p>
            {bundles.map((bundle) => (
              <p key={bundle.name} className="mt-3 text-ink-soft">
                Also in the{" "}
                <Link href="/bundles" className="underline underline-offset-4 hover:text-blue">
                  {bundle.name}
                </Link>
                , {formatPrice(bundle.price)} for {bundle.courses.length} courses.
              </p>
            ))}
          </div>
        </div>
      </div>

      {detail && (
        <section className="inset-panel rounded-[1.75rem] bg-mist" aria-labelledby="inside">
          <div className="grid gap-x-14 gap-y-12 px-5 py-16 md:px-10 md:py-20 lg:grid-cols-2 lg:px-14">
            <div>
              <Headline id="inside" size="panel">
                Inside the course
              </Headline>
              {detail.points.length > 0 && (
                <ul className="mt-6 text-xl">
                  {detail.points.map((point) => (
                    <li key={point} className="border-t border-line py-3 leading-snug">
                      {point}
                    </li>
                  ))}
                </ul>
              )}
              {detail.audience && (
                <p className="mt-6 text-ink-soft">
                  <span className="font-semibold text-ink">Who it is for:</span> {detail.audience}.
                </p>
              )}
              {detail.review && (
                <p className="mt-6 text-ink-soft">
                  <span className="font-semibold text-ink">Rated {detail.review.stars} out of 5.</span>{" "}
                  {detail.review.summary}
                </p>
              )}
            </div>
            <div>
              <h3 className="text-2xl">{plural(course.lessons, "lesson")}</h3>
              <ol className="mt-4">
                {detail.outline.map((part) => (
                  <li key={part.title} className="py-2">
                    <span className="flex justify-between gap-4 leading-snug">
                      <span className="font-semibold">{part.title}</span>
                      <span className="shrink-0 text-ink-soft">{plural(part.lessons, "lesson")}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="mt-1.5 block h-2 rounded-full"
                      style={{
                        width: `${(part.lessons / Math.max(...detail.outline.map((item) => item.lessons))) * 100}%`,
                        backgroundColor: topic.cover,
                      }}
                    />
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      )}

      <section className="shell py-20 md:py-28" aria-labelledby="related">
        <Headline id="related">You could also take</Headline>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {related.map((item) => (
            <CourseTile key={item.id} course={item} heading="h3" />
          ))}
        </div>
      </section>
    </>
  );
}

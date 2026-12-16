import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { HomeData } from "@/controllers/home.controller";
import { plural } from "@/lib/format";
import { ButtonLink } from "@/views/components/Button";
import { CourseTile } from "@/views/components/CourseTile";
import { Headline } from "@/views/components/Headline";
import { Hero } from "@/views/components/Hero";
import { Icon } from "@/views/components/Icon";
import { Portrait } from "@/views/components/Portrait";
import { Price } from "@/views/components/Price";
import { ReviewList } from "@/views/components/ReviewList";
import { Shelf } from "@/views/components/Shelf";
import { TopicPicture, wideTopics } from "@/views/components/TopicPicture";
import { YearJourney } from "@/views/components/YearJourney";

/** Where each subject sits in the grid of pictures, in the order of the topics. */
const tileShapes = [
  "col-span-2",
  "",
  "",
  "",
  "",
  "col-span-2",
  "md:col-start-4 md:row-span-2 md:row-start-1",
  "",
];

export function HomeView({ parts, topics, courseCount, picks, latest, reviews, reviewCount, challenges, trainerCourses, instructors }: HomeData) {
  const [trainTheTrainer, ...otherTrainerCourses] = trainerCourses;
  return (
    <>
      <Hero courseCount={courseCount} topics={topics.map(({ id, name }) => ({ id, name }))} />
      <YearJourney parts={parts} />

      <section className="pb-2.5 pt-24 md:pt-36" aria-labelledby="topics">
        <div className="shell">
          <Headline id="topics">
            Choose what you want to work on
          </Headline>
        </div>
        <ul className="inset-panel mt-10 grid grid-flow-dense auto-rows-[13.5rem] grid-cols-2 gap-2 sm:auto-rows-[19rem] md:mt-14 md:auto-rows-[clamp(11.5rem,22vw,16.5rem)] md:grid-cols-4 md:gap-2.5 2xl:auto-rows-[20rem]">
          {topics.map((topic, index) => (
            <li key={topic.id} className={`grow-in ${tileShapes[index]}`}>
              <Link
                href={`/courses?topic=${topic.id}`}
                className={`group relative block size-full overflow-hidden rounded-[1.75rem] ${topic.id === "work" ? "on-dark text-white" : "text-ink"}`}
              >
                <TopicPicture
                  id={topic.id}
                  wide={wideTopics.includes(topic.id)}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-bottom transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.06]"
                />
                <span className="absolute inset-4 flex flex-col justify-between sm:inset-6 md:inset-4 lg:inset-6">
                  <span className="max-w-[12ch] text-xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[1.75rem] md:text-lg lg:text-2xl 2xl:text-[1.75rem]">{topic.name}</span>
                  <span className="text-[0.9375rem] font-medium leading-tight sm:text-base">{plural(topic.count, "course")}</span>
                </span>
              </Link>
            </li>
          ))}
          <li className="grow-in max-md:col-span-2">
            <Link href="/courses" className="on-dark group flex size-full flex-col justify-between rounded-[1.75rem] bg-ink p-5 text-white transition-colors hover:bg-blue sm:p-6 md:p-4 lg:p-6">
              <span className="text-7xl font-semibold leading-none tracking-[-0.05em] sm:text-8xl md:text-6xl lg:text-8xl">{courseCount}</span>
              <span className="text-xl font-semibold leading-tight tracking-[-0.02em]">See every course</span>
            </Link>
          </li>
        </ul>
      </section>

      <section className="py-24 md:py-36" aria-labelledby="picks">
        <div className="shell">
          <Headline id="picks">
            Start with one of these
          </Headline>
        </div>
        <Shelf label="courses" className="mt-10 md:mt-14">
          {picks.map((course) => (
            <li key={course.id} className="w-[70vw] max-w-72 shrink-0 snap-start lg:w-auto lg:max-w-none">
              <CourseTile course={course} heading="h3" />
            </li>
          ))}
        </Shelf>
      </section>

      <section className="on-dark inset-panel overflow-hidden rounded-[1.75rem] bg-ink text-white lg:grid lg:grid-cols-2" aria-labelledby="trainer">
        <div className="relative min-h-80 lg:order-2 lg:min-h-0">
          <Image src="/hero/menu.webp" alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="px-5 py-14 sm:px-10 md:py-16 2xl:px-14 2xl:py-20">
          <Headline id="trainer" size="panel">
            Learn to teach what you know
          </Headline>
          <p className="mt-6 max-w-[44ch] text-lg text-white/80 sm:text-xl">
            {trainTheTrainer.title} is one of the academy&rsquo;s top courses: an{" "}
            {trainTheTrainer.level.toLowerCase()} certification in {plural(trainTheTrainer.lessons, "lesson")}, led
            by {trainTheTrainer.instructor}.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink href={`/courses/${trainTheTrainer.slug}`} variant="light">
              See {trainTheTrainer.title}
            </ButtonLink>
            <Price price={trainTheTrainer.price} originalPrice={trainTheTrainer.originalPrice} className="text-2xl" />
          </div>
          <ul className="mt-12 divide-y divide-white/15 border-t border-white/15">
            {otherTrainerCourses.map((course) => (
              <li key={course.id}>
                <Link href={`/courses/${course.slug}`} className="flex items-baseline justify-between gap-6 py-4 hover:text-sun">
                  <span className="text-lg font-medium leading-snug">{course.title}</span>
                  <Price price={course.price} className="shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="habit inset-panel mt-2 rounded-[1.75rem] bg-sun px-5 py-14 sm:px-10 md:mt-2.5 md:py-16 2xl:px-14 2xl:py-20" aria-labelledby="challenges">
        <Headline id="challenges">Twenty-one days, one habit</Headline>
        <div className="mt-6 grid items-center gap-x-14 gap-y-9 lg:grid-cols-2">
          <p className="max-w-[40ch] text-lg sm:text-xl lg:self-start">
            Each challenge has 21 lessons, one for each day. Go at your own pace: access is for life.
          </p>
          <ol className="grid w-full max-w-[30rem] grid-cols-7 gap-1.5 sm:gap-2 lg:ml-auto" aria-hidden="true">
            {Array.from({ length: 21 }, (_, index) => (
              <li key={index} className="relative grid aspect-square place-items-center rounded-full bg-white/55 text-base font-semibold sm:text-lg">
                {index + 1}
                <span
                  className={`day-tick absolute inset-0 grid place-items-center rounded-full text-white ${index === 20 ? "is-last bg-blue" : "bg-ink"}`}
                  style={{ "--day": index } as CSSProperties}
                >
                  <Icon name="check" className="size-2/5" />
                </span>
              </li>
            ))}
          </ol>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-2 md:mt-14 md:grid-cols-3 lg:grid-cols-5">
          {challenges.map((course) => (
            <li key={course.id} className="max-md:last:odd:col-span-2">
              <Link
                href={`/courses/${course.slug}`}
                className="group flex h-full min-h-32 flex-col justify-between gap-5 rounded-[1.25rem] bg-white p-4 transition-colors hover:bg-ink hover:text-white"
              >
                <span className="text-[1.0625rem] font-semibold leading-[1.15] tracking-[-0.02em] 2xl:text-xl 2xl:leading-[1.15]">{course.title}</span>
                <span className="flex items-center justify-between">
                  <Price price={course.price} className="text-[0.9375rem]" />
                  <Icon name="chevron" className="size-4 -rotate-90 transition-transform motion-safe:group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="inset-panel mt-2 rounded-[1.75rem] bg-mist md:mt-2.5" aria-labelledby="latest">
        <div className="px-5 py-14 sm:px-10 md:py-16 2xl:px-14 2xl:py-20">
          <Headline id="latest">
            New this season
          </Headline>
          <ul className="mt-8 border-t border-ink/10 md:mt-10 lg:grid lg:grid-cols-2 lg:gap-x-14">
            {latest.map((course) => (
              <li key={course.id} className="border-b border-ink/10">
                <Link href={`/courses/${course.slug}`} className="group flex items-baseline justify-between gap-6 py-4">
                  <span className="leading-snug">
                    <span className="text-xl font-semibold tracking-[-0.02em] group-hover:text-blue sm:text-2xl">{course.title}</span>
                    {course.subtitle && <span className="block text-base text-ink-soft">{course.subtitle}</span>}
                  </span>
                  <Price price={course.price} className="shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell py-24 md:py-36" aria-labelledby="reviews">
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
          <Headline id="reviews" className="min-w-0 flex-1 basis-80">
            What people say about the academy
          </Headline>
          <ButtonLink href="/reviews" variant="outline">
            See all {reviewCount} reviews
          </ButtonLink>
        </div>
        <ReviewList reviews={reviews} className="mt-10 md:mt-14" />
      </section>

      <section className="shell pb-24 md:pb-32" aria-labelledby="teachers">
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
          <Headline id="teachers" className="min-w-0 flex-1 basis-60">
            Meet your teachers
          </Headline>
          <ButtonLink href="/instructors" variant="outline">
            Read about them
          </ButtonLink>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 md:mt-14 md:grid-cols-3 lg:grid-cols-5 lg:gap-x-4">
          {instructors.map((person) => (
            <li key={person.name}>
              <Portrait name={person.name} photo={person.photo} />
              <h3 className="mt-4 text-xl">{person.name}</h3>
              <p className="mt-1 text-base leading-snug text-ink-soft text-left">{person.role}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

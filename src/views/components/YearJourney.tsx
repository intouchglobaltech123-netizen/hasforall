"use client";

import Link from "next/link";
import { useCallback, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import type { JourneyPart } from "@/controllers/programme.controller";
import { formatPrice } from "@/lib/format";
import { buttonClass, ButtonLink } from "./Button";
import { Headline } from "./Headline";
import { Icon } from "./Icon";
import { useReducedMotion } from "./useReducedMotion";
import { YearStairs } from "./YearStairs";

const PART_COLOURS = ["#FF6B4A", "#FFB020", "#15976F", "#1F55F0", "#6E56F8", "#1B2747"];
/** A light tint of each part, for the glow behind the books. */
const PART_TINTS = ["#ffc9ba", "#ffdf9c", "#b4e8d0", "#bcd0ff", "#d0c6ff", "#b9c9f5"];
const DAYS = 365;

const weekOf = (day: number) => Math.min(52, Math.ceil(day / 7));

/** Day of the year in India, where the academy runs the programme. */
function todayInIndia() {
  const [year, month, day] = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" })
    .format(new Date())
    .split("-")
    .map(Number);
  return Math.min(DAYS, Math.round((Date.UTC(year, month - 1, day) - Date.UTC(year, 0, 1)) / 864e5) + 1);
}
const dateLabel = (day: number) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", timeZone: "UTC" }).format(
    Date.UTC(2026, 0, day),
  );
const subscribeNever = () => () => {};

export function YearJourney({ parts }: { parts: JourneyPart[] }) {
  const content = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const today = useSyncExternalStore(subscribeNever, todayInIndia, () => 0);
  /** Closed, the section is one screen. "Read more" opens the climb through the six parts. */
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const still = useReducedMotion();

  const day = picked ?? today;
  const week = day ? weekOf(day) : 0;
  const lesson = parts.flatMap((part) => part.weeks).find((item) => item.week === week);
  const todaysPart = Math.max(0, parts.findIndex((part) => week <= part.lastWeek));
  const partEnds = useMemo(
    () => parts.map((part, index) => (index === parts.length - 1 ? DAYS : part.lastWeek * 7)),
    [parts],
  );
  const track = useMemo(() => {
    const stops = partEnds.flatMap((end, index) => [
      `${PART_COLOURS[index]} ${(((partEnds[index - 1] ?? 0) / DAYS) * 100).toFixed(1)}%`,
      `${PART_COLOURS[index]} ${((end / DAYS) * 100).toFixed(1)}%`,
    ]);
    return `linear-gradient(90deg, ${stops.join(", ")})`;
  }, [partEnds]);

  /** Reads how far the page has moved through the opening screen and the six parts. */
  const getProgress = useCallback(() => {
    // The parts have no size while the section is closed.
    const steps = [...(content.current?.children ?? [])].filter((step) => step.clientHeight > 0);
    for (let index = steps.length - 1; index >= 0; index--) {
      const box = steps[index].getBoundingClientRect();
      if (box.top <= 0) {
        const through = Math.min(1, -box.top / box.height);
        return Math.min(steps.length - 1, index + through);
      }
    }
    return 0;
  }, []);

  /** On upright screens the stairs sit below the headline first, then rise above each card. */
  const moveStage = useCallback((progress: number) => {
    // Beside each other (a sideways screen), only the title has to stay clear; stacked, the sentence below it too.
    const words = window.matchMedia("(min-width: 64rem), (orientation: landscape)").matches ? title.current : intro.current;
    if (!section.current || !words || !stage.current) return;
    section.current.style.setProperty("--fade", `${Math.max(-80, Math.round(words.getBoundingClientRect().bottom))}px`);
    stage.current.style.setProperty("--climb", Math.min(1, progress).toFixed(3));
    // The glow takes the colour of the part on screen.
    if (glow.current) glow.current.style.backgroundColor = progress > 0.5 ? PART_TINTS[Math.min(5, Math.round(progress) - 1)] : "";
  }, []);

  /** Opens the climb at one of the six parts. */
  const goToPart = (index: number) => {
    flushSync(() => setOpen(true));
    const part = content.current?.children[index + 1] as HTMLElement | undefined;
    if (!part) return;
    part.focus({ preventScroll: true });
    // Exactly to the top: each part fills the screen and leaves room for the menu bar itself.
    window.scrollTo({ top: part.getBoundingClientRect().top + window.scrollY, behavior: still ? "instant" : "smooth" });
  };
  const showLess = () => {
    flushSync(() => setOpen(false));
    section.current?.scrollIntoView({ behavior: "instant" });
    toggle.current?.focus({ preventScroll: true });
  };

  return (
    <section ref={section} id="year" className="relative mx-2 mt-2 rounded-[1.75rem] bg-mist [--fade:40svh] md:mx-2.5 md:mt-2.5" style={{ "--tint": PART_TINTS[todaysPart] } as React.CSSProperties} aria-label="The 2026 programme, week by week">
      <div className="pointer-events-none absolute inset-0 overflow-clip rounded-[1.75rem]" aria-hidden="true">
        <div ref={glow} className="sticky top-0 h-svh bg-(--tint) transition-colors duration-700 [mask-image:radial-gradient(75%_95%_at_50%_62%,black,transparent)] lg:[mask-image:radial-gradient(62%_105%_at_80%_48%,black,transparent)]" />
      </div>
      <div className="sticky top-0 h-svh overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_var(--fade),black_calc(var(--fade)+110px))]">
        <div
          ref={stage}
          className="absolute left-1/2 top-[calc(45%_-_var(--climb,0)*20%)] md:top-[calc(37%_-_var(--climb,0)*8%)] w-[min(128vw,86svh)] -translate-x-1/2 -translate-y-1/2 lg:left-auto lg:right-[calc(var(--side)-1.875rem)] lg:top-[calc(56%_-_var(--climb,0)*6%)] lg:w-[min(46vw,104svh)] lg:translate-x-0 max-lg:landscape:left-auto max-lg:landscape:right-0 max-lg:landscape:top-1/2 max-lg:landscape:w-[46vw] max-lg:landscape:translate-x-0"
        >
          <YearStairs
            parts={parts}
            colours={PART_COLOURS}
            pickedWeek={open ? null : week || 1}
            still={still}
            getProgress={getProgress}
            onMove={moveStage}
          />
          {week > 0 && !open && (
            <p className="absolute left-[12%] top-[36%] hidden items-center gap-2 rounded-full bg-white/80 py-2 pl-3 pr-4 text-[0.9375rem] font-semibold shadow-[0_12px_30px_-12px_rgb(11_16_32/0.4)] backdrop-blur-md lg:flex">
              <span className="size-2.5 rounded-full" style={{ backgroundColor: PART_COLOURS[todaysPart] }} />
              {day === today ? "Today" : dateLabel(day)}, week {week}
            </p>
          )}
        </div>
      </div>

      <div ref={content} className="pointer-events-none relative -mt-[100svh]">
        <div className="shell-framed flex min-h-svh flex-col justify-between gap-[min(72vw,29svh)] pb-6 pt-28 lg:justify-center lg:gap-10 lg:pb-10 lg:[@media(max-height:800px)]:gap-6 lg:[@media(max-height:800px)]:pt-24">
          <div ref={intro} className="relative">
            <div ref={title}>
              <Headline as="h1">One book for every week of the year</Headline>
            </div>
            <p className="mt-4 max-w-[42ch] text-lg leading-snug sm:text-xl sm:leading-normal lg:max-w-[46%]">
              The 2026 programme has six parts. Pick a day to see that week&rsquo;s lesson.
            </p>
          </div>

          <div>
            <div className="pointer-events-auto rounded-[1.75rem] border border-white bg-white/85 p-5 shadow-[0_30px_60px_-28px_rgb(11_16_32/0.4)] backdrop-blur-xl sm:p-6 lg:max-w-[min(46%,34rem)]">
              <div className="flex items-center justify-between gap-4">
                <label htmlFor="day" className="whitespace-nowrap text-[1.375rem] font-semibold leading-tight tracking-[-0.03em] sm:text-[1.75rem]">
                  {day ? dateLabel(day) : "Pick a day"}
                </label>
                {picked !== null && picked !== today ? (
                  <button type="button" onClick={() => setPicked(today)} className="shrink-0 rounded-full bg-sky px-3.5 py-1.5 text-[0.9375rem] font-semibold text-blue-deep hover:bg-blue hover:text-white">
                    Back to today
                  </button>
                ) : (
                  day > 0 && <span className="shrink-0 max-[22.5rem]:hidden rounded-full bg-mist px-3.5 py-1.5 text-[0.9375rem] font-medium text-ink-soft">Day {day} of {DAYS}</span>
                )}
              </div>
              <input
                id="day"
                type="range"
                min={1}
                max={DAYS}
                value={day || 1}
                onChange={(event) => setPicked(Number(event.target.value))}
                aria-valuetext={day ? `${dateLabel(day)}, week ${week}${lesson ? `, ${lesson.title}` : ""}` : undefined}
                className="day-range mt-1"
                style={{ "--track": track } as React.CSSProperties}
              />
              <div aria-hidden="true" className="-mt-1 flex justify-between text-[0.8125rem] font-medium text-ink-soft">
                <span>January</span>
                <span>December</span>
              </div>
              <div className="mt-4 flex min-h-[4.75rem] items-stretch">
                {lesson ? (
                  <Link href={`/courses/${lesson.slug}`} className="group flex w-full items-center gap-4 rounded-2xl bg-mist p-3 pr-4 leading-snug transition-colors hover:bg-sky">
                    <span className="w-1.5 self-stretch rounded-full" style={{ backgroundColor: PART_COLOURS[partEnds.findIndex((end) => day <= end)] }} />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.9375rem] text-ink-soft">Week {week} lesson</span>
                      <span className="block text-lg font-semibold leading-tight tracking-[-0.02em]">{lesson.title}</span>
                    </span>
                    <span className="font-semibold">{formatPrice(lesson.price)}</span>
                    <Icon name="chevron" className="size-4 -rotate-90 transition-transform motion-safe:group-hover:translate-x-1" />
                  </Link>
                ) : week ? (
                  <p className="flex w-full items-center rounded-2xl bg-mist px-4 py-3 text-base leading-snug text-ink-soft">
                    Week {week} has no course listed yet. Pick an earlier day to see what is open.
                  </p>
                ) : null}
              </div>
              <button
                ref={toggle}
                type="button"
                aria-expanded={open}
                aria-controls="year-parts"
                onClick={open ? showLess : () => goToPart(0)}
                className={`mt-3 w-full gap-2 ${buttonClass()}`}
              >
                {open ? "Show less" : "Read more"}
                <Icon name="chevron" className={`size-5 ${open ? "rotate-180" : ""}`} />
              </button>
            </div>
            <ul className={`pointer-events-auto mt-5 hidden gap-2 md:grid md:grid-cols-3 xl:grid-cols-6 ${open ? "md:hidden" : ""}`}>
              {parts.map((part, index) => (
                <li key={part.slug}>
                  <button
                    type="button"
                    onClick={() => goToPart(index)}
                    className={`flex h-full w-full cursor-pointer flex-col items-start gap-1.5 rounded-2xl p-3.5 text-left transition-colors hover:bg-white ${index === todaysPart ? "bg-white shadow-[0_14px_30px_-18px_rgb(11_16_32/0.5)]" : "bg-white/75 backdrop-blur-lg"}`}
                  >
                    <span className="flex items-center gap-2 text-[0.8125rem] font-medium text-ink-soft">
                      <span className="h-1.5 w-6 rounded-full" style={{ backgroundColor: PART_COLOURS[index] }} />
                      Weeks {part.firstWeek} to {part.lastWeek}
                    </span>
                    <span className="text-[0.9375rem] font-semibold leading-tight tracking-[-0.015em]">{part.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {parts.map((part, index) => (
          <div
            key={part.slug}
            id={index === 0 ? "year-parts" : undefined}
            tabIndex={-1}
            hidden={!open}
            className="min-h-svh scroll-mt-0 items-end pt-24 outline-none not-[[hidden]]:flex lg:items-center"
          >
            <div className="shell-framed pb-5 lg:pb-0">
              <article className="pointer-events-auto rounded-[1.75rem] bg-white p-5 shadow-[0_20px_50px_-24px_rgb(11_16_32/0.35)] sm:p-7 lg:max-w-[min(46%,36rem)] 2xl:p-8">
                <p className="flex items-center gap-2 text-base font-semibold text-ink-soft">
                  <span
                    className="size-4 rounded-full border border-ink/20"
                    style={{ backgroundColor: PART_COLOURS[index] }}
                    aria-hidden="true"
                  />
                  Weeks {part.firstWeek} to {part.lastWeek}
                </p>
                <Headline size="small" className="mt-2">
                  {part.title}
                </Headline>
                <ul className="mt-3 columns-2 gap-x-4 text-base leading-tight sm:mt-5 sm:gap-x-6 sm:leading-snug">
                  {part.weeks.map((item) => (
                    <li key={item.slug} className="break-inside-avoid">
                      <Link
                        href={`/courses/${item.slug}`}
                        className={`block py-1 underline-offset-4 hover:underline ${item.week === week ? "font-semibold text-blue" : ""}`}
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-6">
                  <ButtonLink href={`/courses/${part.slug}`}>
                    See weeks {part.firstWeek} to {part.lastWeek}
                  </ButtonLink>
                  <p className="font-semibold">{formatPrice(part.price)}</p>
                  <button type="button" onClick={showLess} className="ml-auto flex min-h-11 items-center gap-1.5 font-semibold text-blue underline-offset-4 hover:underline">
                    Show less
                    <Icon name="chevron" className="size-4 rotate-180" />
                  </button>
                </div>
              </article>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

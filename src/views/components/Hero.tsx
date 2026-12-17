"use client";

import Form from "next/form";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { academyFigures } from "@/models/site.model";
import type { TopicId } from "@/models/topic.model";
import { ButtonLink } from "./Button";
import { Headline } from "./Headline";
import { HeroFilm } from "./HeroFilm";
import { Icon } from "./Icon";
import { TopicPicture } from "./TopicPicture";

const screen = "min-h-svh";
/** On a phone one line would be tiny over the picture, so there the words stack up large. */
const onPhones = "max-sm:[&>*]:text-[3.05rem]! max-sm:[&>*]:leading-[0.94]! max-[22.5rem]:[&>*]:text-[2.15rem]!";

const glass = "border border-white/25 bg-white/[0.13] shadow-[0_24px_60px_-24px_rgb(3_12_40/0.7)] backdrop-blur-xl backdrop-saturate-150";
const sun = "bg-sun! text-ink! hover:bg-white!";

type HeroTopic = { id: TopicId; name: string };

/** Dust drifting through the window light. Still when reduced motion is on or the hero is out of sight. */
function Dust() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const surface = canvas.current;
    const pen = surface?.getContext("2d");
    if (!surface || !pen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const specks = Array.from({ length: 46 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: 0.6 + Math.random() * 1.9,
      speed: 0.004 + Math.random() * 0.009,
      phase: Math.random() * 6.28,
    }));
    let request = 0;
    const draw = (time: number) => {
      request = requestAnimationFrame(draw);
      const width = surface.clientWidth;
      const height = surface.clientHeight;
      if (surface.width !== width || surface.height !== height) {
        surface.width = width;
        surface.height = height;
      }
      pen.clearRect(0, 0, width, height);
      const seconds = time / 1000;
      for (const speck of specks) {
        const x = (speck.x + seconds * speck.speed * 0.6 + Math.sin(seconds * 0.4 + speck.phase) * 0.012) % 1;
        const y = 1 - ((speck.y + seconds * speck.speed) % 1);
        pen.globalAlpha = 0.16 + 0.34 * (0.5 + 0.5 * Math.sin(seconds * 0.9 + speck.phase));
        pen.fillStyle = "#fff1cf";
        pen.beginPath();
        pen.arc(x * width, y * height * 0.8, speck.size, 0, 6.2832);
        pen.fill();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(request);
      if (entry.isIntersecting) request = requestAnimationFrame(draw);
    });
    observer.observe(surface);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(request);
    };
  }, []);
  return <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />;
}

/** A way straight into the courses: search, or pick a subject. */
function CourseFinder({ topics }: { topics: HeroTopic[] }) {
  const router = useRouter();
  return (
    <div className={`mb-auto mt-auto hidden w-full max-w-[27rem] rounded-[1.75rem] p-5 wide:md:block wide:[@media(max-height:38rem)]:hidden! ${glass}`}>
      <p className="text-left text-2xl font-semibold leading-tight tracking-[-0.03em]">What do you want to learn?</p>
      <Form
        action="/courses"
        role="search"
        className="mt-4 flex h-13 items-center gap-2 rounded-full bg-white pl-4 pr-1.5 text-ink"
        onSubmit={(event) => {
          event.preventDefault();
          const words = String(new FormData(event.currentTarget).get("q") ?? "").trim();
          router.push(words ? `/courses?q=${encodeURIComponent(words)}` : "/courses");
        }}
      >
        <Icon name="search" className="size-5 shrink-0 text-blue" />
        <input name="q" type="search" aria-label="Search courses" placeholder="Try meditation or leadership" className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-ink-soft" />
        <button type="submit" aria-label="Search" className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-blue text-white transition-colors hover:bg-ink">
          <Icon name="chevron" className="size-4 -rotate-90" />
        </button>
      </Form>
      <ul className="mt-3 grid grid-cols-2 gap-1.5">
        {topics.map((topic) => (
          <li key={topic.id}>
            <Link href={`/courses?topic=${topic.id}`} className="flex h-10 items-center gap-2 rounded-full whitespace-nowrap bg-white/15 pl-1 pr-2 text-[0.8125rem] font-medium transition-colors hover:bg-white hover:text-ink">
              <span className="relative size-8 shrink-0 overflow-hidden rounded-full">
                <TopicPicture id={topic.id} sizes="2rem" className="scale-125" />
              </span>
              {topic.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Two screens tall: the headline, then the camera closes in on the cap. */
export function Hero({ courseCount, topics }: { courseCount: number; topics: HeroTopic[] }) {
  const section = useRef<HTMLElement>(null);
  const figures = [...academyFigures.slice(0, 2), [String(courseCount), "online courses"]] as const;
  const summary = `${courseCount} online courses in life coaching, soul enrichment and personality development.`;
  return (
    <section ref={section} className="on-dark relative text-white" aria-labelledby="hero-title">
      <div className="sticky top-0 h-svh p-2 md:p-2.5">
        <div className="relative h-full overflow-hidden rounded-[1.75rem] bg-[#0b55bd]">
        <HeroFilm section={section} />
        {/* Keeps the words readable over the lighter parts of the wall. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(0deg,rgb(4_16_48/0.9),rgb(5_22_64/0.7)_24%,rgb(6_30_84/0.24)_42%,transparent_58%)] tall:bg-[linear-gradient(180deg,rgb(6_38_104/0.55),rgb(6_38_104/0.25)_34%,transparent_46%)]"
        />
          <Dust />
        </div>
      </div>

      <div className="relative -mt-[100svh]">
        <div className={`shell flex flex-col justify-end pb-11 pt-24 tall:justify-between tall:pb-7 tall:pt-28 max-[22.5rem]:pt-[5.125rem]! relative ${screen}`}>
          <CourseFinder topics={topics.filter((topic) => ["mind", "energy", "habits", "soul"].includes(topic.id))} />
          {/* The academy's own figures, in the light beside the books. */}
          <ul className="absolute right-[max(1.75rem,calc(var(--side)-7rem))] top-[24%] hidden gap-3 wide:lg:grid wide:[@media(max-height:38rem)]:hidden!">
            {figures.map(([figure, label], index) => (
              <li key={label} className={`w-36 rounded-3xl px-4 py-3.5 motion-safe:animate-[hero-float_7s_ease-in-out_infinite_alternate] ${glass} bg-[#0a2c74]/60!`} style={{ animationDelay: `${index * -2.3}s` }}>
                <span className="block text-[1.75rem] font-semibold leading-none tracking-[-0.04em]">{figure}</span>
                <span className="mt-1.5 block text-[0.875rem] leading-tight text-white/85">{label}</span>
              </li>
            ))}
          </ul>
          <style>{"@keyframes hero-float { from { transform: translateY(-5px) } to { transform: translateY(7px) } }"}</style>
          <div>
            <Headline as="h1" id="hero-title" size="hero" className={onPhones}>
              Step up to happiness and success
            </Headline>
            <p className="mt-4 max-w-[42ch] text-left text-lg leading-snug max-[22.5rem]:mt-2.5 max-[22.5rem]:text-base sm:text-xl lg:hidden">{summary}</p>
          </div>
          <div>
          <ul className={`mb-3 hidden grid-cols-3 rounded-3xl py-3 text-center tall:grid tall:max-w-xl max-[22.5rem]:hidden! ${glass} bg-[#0b2a66]/55!`}>
            {figures.map(([figure, label]) => (
              <li key={label} className="border-l border-white/20 px-1 first:border-l-0">
                <span className="block text-xl font-semibold leading-none tracking-[-0.03em] sm:text-2xl">{figure}</span>
                <span className="mt-1 block text-[0.8125rem] leading-tight text-white/85">{label}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-3 max-xs:flex-nowrap lg:flex-nowrap wide:mt-6">
            <p className="mr-auto hidden min-w-0 max-w-[42ch] hyphens-none text-left text-xl leading-snug lg:block">{summary}</p>
            <ButtonLink href="/courses" variant="light" className={`${sun} lg:shrink-0 lg:whitespace-nowrap max-xs:flex-1 max-xs:whitespace-nowrap max-xs:px-2! max-xs:text-base! max-[22.5rem]:text-[0.9375rem]!`}>
              Browse courses
            </ButtonLink>
            <ButtonLink href="/programme-2026" variant="ink" className="border border-white/30 bg-white/15! backdrop-blur-xl hover:bg-white! hover:text-ink! lg:shrink-0 lg:whitespace-nowrap max-xs:flex-1 max-xs:whitespace-nowrap max-xs:px-2! max-xs:text-base! max-[22.5rem]:text-[0.9375rem]!">
              2026 programme
            </ButtonLink>
          </div>
          </div>
        </div>

        <div className={`shell flex flex-col justify-end pb-11 pt-24 tall:justify-start tall:pt-28 ${screen}`}>
          <div className="tall:opacity-[clamp(0,(var(--hero-scroll,1)-0.74)*6,1)]">
            <Headline size="hero" className={onPhones}>
              Over 1 lakh people have joined
            </Headline>
            <p className="mt-4 max-w-[46ch] text-left text-lg leading-snug sm:text-xl">
              The academy has run more than 1,000 live trainings for companies, colleges and schools.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

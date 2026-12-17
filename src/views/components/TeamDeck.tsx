"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Icon } from "./Icon";
import { Portrait } from "./Portrait";

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  photo: string;
  links: { href: string; label: string }[];
};

const arrow = "grid size-13 place-items-center rounded-full bg-white text-ink shadow-[0_10px_24px_-12px_rgb(11_16_32/0.5)] transition-colors hover:bg-blue hover:text-white";
const SWIPE = 45;

/**
 * The team as a ring of cards in 3D. The one in front is described beside it. Turn the ring
 * with the arrows, the arrow keys, a swipe, or by choosing a card further back.
 */
export function TeamDeck({ team, children }: { team: TeamMember[]; children: React.ReactNode }) {
  const [front, setFront] = useState(0);
  const start = useRef<{ x: number; done: boolean } | null>(null);
  const count = team.length;
  const turn = (step: number) => setFront((now) => (now + step + count) % count);

  /** How many places a card is from the front, by the shorter way round. */
  const placeOf = (index: number) => {
    const ahead = (index - front + count) % count;
    return ahead > count / 2 ? ahead - count : ahead;
  };
  const onKey = (event: KeyboardEvent) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    turn(event.key === "ArrowRight" ? 1 : -1);
  };
  const onMove = (event: PointerEvent) => {
    const from = start.current;
    if (!from || from.done || Math.abs(event.clientX - from.x) < SWIPE) return;
    from.done = true;
    turn(event.clientX < from.x ? 1 : -1);
  };
  const end = () => {
    // A click follows the end of a swipe; it must not also choose the card under the finger.
    const swiped = start.current?.done;
    setTimeout(() => {
      if (swiped) start.current = null;
    });
    if (!swiped) start.current = null;
  };

  return (
    <div className="grid items-center gap-x-10 gap-y-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]" onKeyDown={onKey}>
      <div className="max-lg:contents">
        <div className="max-lg:order-1">{children}</div>
        <div className="max-lg:order-3">
          {/* All descriptions share one place, so nothing moves when the ring turns. */}
          <div className="grid lg:mt-8" aria-live="polite">
            {team.map((person, index) => (
              <div
                key={person.name}
                className={`col-start-1 row-start-1 transition-[opacity,transform,visibility] duration-300 motion-reduce:transition-none max-lg:text-center ${index === front ? "delay-150" : "invisible translate-y-3 opacity-0"}`}
              >
                <h2 className="text-[2rem] lg:text-[2.5rem]">{person.name}</h2>
                <p className="mt-2 text-lg leading-snug text-ink-soft max-lg:text-center lg:text-left">{person.role}</p>
                <p className="mx-auto mt-4 max-w-[56ch] text-left leading-normal lg:mx-0">{person.bio}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5 max-lg:justify-center">
                  {person.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="inline-block rounded-full bg-white px-4 py-2.5 text-[0.9375rem] font-semibold leading-tight text-blue-deep transition-colors hover:bg-blue hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* On computers the card size follows the column, so the ring never reaches the words. */}
      <div className="@container max-lg:order-2">
        <div
          className="relative mx-auto h-[min(25rem,92vw)] touch-pan-y select-none [perspective:1300px] sm:h-[29rem] lg:h-[min(33rem,66cqw)]"
          onPointerDown={(event) => {
            start.current = { x: event.clientX, done: false };
          }}
          onPointerMove={onMove}
          onPointerUp={end}
          onPointerCancel={end}
          onPointerLeave={end}
        >
          {team.map((person, index) => {
            const place = placeOf(index);
            const far = Math.abs(place);
            return (
              <button
                key={person.name}
                type="button"
                tabIndex={far ? -1 : 0}
                aria-label={far ? `Show ${person.name}` : person.name}
                aria-current={far ? undefined : "true"}
                onClick={() => !start.current?.done && setFront(index)}
                onDragStart={(event) => event.preventDefault()}
                className="absolute inset-y-0 left-1/2 aspect-[4/5] rounded-[1.75rem] outline-offset-4 transition-[transform,filter] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none"
                style={{
                  transform: `translateX(-50%) translateX(${place * 42}%) translateZ(${far * -190}px) rotateY(${place * -24}deg)`,
                  zIndex: 10 - far,
                  filter: far ? `brightness(${1 + far * 0.06})` : undefined,
                }}
              >
                <span className="block size-full overflow-hidden rounded-[1.75rem] border-[6px] border-white bg-white shadow-[0_34px_60px_-30px_rgb(11_16_32/0.55)]">
                  <Portrait name={person.name} photo={person.photo} className="h-full rounded-[1.375rem]" />
                </span>
              </button>
            );
          })}
        </div>
        <div className="mt-6 flex items-center justify-center gap-4">
          <button type="button" aria-label="Previous instructor" onClick={() => turn(-1)} className={arrow}>
            <Icon name="chevron" className="size-5 rotate-90" />
          </button>
          <span className="flex gap-2" aria-hidden="true">
            {team.map((person, index) => (
              <span key={person.name} className={`h-2 rounded-full transition-all duration-300 ${index === front ? "w-7 bg-blue" : "w-2 bg-ink/20"}`} />
            ))}
          </span>
          <button type="button" aria-label="Next instructor" onClick={() => turn(1)} className={arrow}>
            <Icon name="chevron" className="size-5 -rotate-90" />
          </button>
        </div>
      </div>
    </div>
  );
}

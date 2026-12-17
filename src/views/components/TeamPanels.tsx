"use client";

import Link from "next/link";
import { useState } from "react";
import { Portrait } from "./Portrait";

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  photo: string;
  links: { href: string; label: string }[];
};

/**
 * The team side by side. Pointing at someone, or choosing them, opens their panel and shows
 * who they are; the others step back. On phones and tablets everyone is open, one below the other.
 */
export function TeamPanels({ team }: { team: TeamMember[] }) {
  const [chosen, setChosen] = useState(0);
  // The words only slide in once someone is chosen; the first panel is simply there.
  const [moved, setMoved] = useState(false);
  const choose = (index: number) => {
    if (index === chosen) return;
    setMoved(true);
    setChosen(index);
  };
  return (
    <ul className="flex flex-col gap-3 lg:h-[38rem] lg:flex-row 2xl:h-[42rem]">
      {team.map((person, index) => {
        const open = chosen === index;
        return (
          <li
            key={person.name}
            onPointerEnter={(event) => event.pointerType === "mouse" && choose(index)}
            className={`relative overflow-hidden rounded-[1.75rem] bg-mist transition-[flex-grow] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none max-lg:sm:grid max-lg:sm:grid-cols-[2fr_3fr] lg:min-w-0 lg:basis-0 ${open ? "lg:grow-[7] xl:grow-[6]" : "lg:grow"}`}
          >
            <div className={`transition-[width] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none lg:absolute lg:inset-y-0 lg:left-0 ${open ? "lg:w-[43%]" : "lg:w-full"}`}>
              <Portrait name={person.name} photo={person.photo} className="h-full rounded-none max-sm:aspect-[5/4]! max-lg:sm:aspect-auto! lg:aspect-auto!" />
            </div>
            <button
              type="button"
              aria-expanded={open}
              onClick={() => choose(index)}
              className={`absolute inset-0 flex items-end justify-center p-3 outline-offset-[-6px] transition-opacity duration-300 max-lg:hidden ${open ? "pointer-events-none opacity-0" : "delay-200"}`}
            >
              <span className="rotate-180 whitespace-nowrap rounded-full bg-white px-2.5 py-4 text-base font-semibold leading-none tracking-[-0.02em] [writing-mode:vertical-rl]">{person.name}</span>
            </button>
            <div
              className={`flex flex-col justify-center p-6 sm:p-8 lg:absolute lg:inset-y-0 lg:right-0 lg:w-[57%] lg:px-7 2xl:px-10 ${open ? (moved ? "team-words" : "") : "lg:invisible"}`}
            >
                <h2 className="text-3xl lg:text-[1.625rem] xl:text-[2rem]">{person.name}</h2>
                <p className="mt-2 text-left leading-snug text-ink-soft">{person.role}</p>
                <p className="mt-4 text-left text-base leading-normal">{person.bio}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {person.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="inline-block rounded-2xl bg-sky px-3.5 py-2 text-[0.9375rem] font-semibold leading-tight text-blue-deep transition-colors hover:bg-blue hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

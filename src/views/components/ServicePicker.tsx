"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import type { ProgrammeGroup } from "@/models/service.model";
import { ButtonLink } from "./Button";

/** Each panel continues the pale backdrop of its picture, so the two read as one. */
const colours: Record<string, string> = {
  companies: "#dfd8ff",
  colleges: "#ffddc7",
  schools: "#ccf2e1",
  academy: "#faeac0",
};

/** Pick who the programme is for, and see only that list. */
export function ServicePicker({ groups }: { groups: ProgrammeGroup[] }) {
  const [chosen, setChosen] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (event: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (chosen + step + groups.length) % groups.length;
    setChosen(next);
    tabs.current[next]?.focus();
  };
  return (
    <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] md:gap-6 lg:gap-10">
      <div role="tablist" aria-label="Who the programme is for" onKeyDown={onKey} className="flex flex-col md:self-start">
        {groups.map((group, index) => (
          <button
            key={group.id}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`${group.id}-tab`}
            aria-selected={chosen === index}
            aria-controls={`${group.id}-panel`}
            tabIndex={chosen === index ? 0 : -1}
            onClick={() => setChosen(index)}
            className="min-h-12 rounded-2xl px-4 py-2.5 text-left text-lg font-semibold leading-tight tracking-[-0.025em] text-ink-soft transition-colors hover:text-ink aria-selected:bg-white aria-selected:text-ink md:py-4 lg:px-5 lg:text-2xl"
          >
            {group.title}
          </button>
        ))}
      </div>
      {groups.map((group, index) => (
        <div
          key={group.id}
          role="tabpanel"
          id={`${group.id}-panel`}
          aria-labelledby={`${group.id}-tab`}
          hidden={chosen !== index}
          className="menu-panel flex-col overflow-hidden rounded-[1.75rem] not-[[hidden]]:flex md:min-h-[38rem]"
          style={{ backgroundColor: colours[group.id] }}
        >
          <div className="relative h-56 shrink-0 [mask-image:linear-gradient(black_80%,transparent)] sm:h-72">
            <Image src={`/services/${group.id}.webp`} alt="" fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover object-[50%_55%]" />
          </div>
          <div className="flex flex-1 flex-col p-5 pt-3 lg:p-8 lg:pt-3">
            <p className="text-left text-xl font-semibold leading-snug tracking-[-0.02em]">{group.summary}</p>
            <ul className="mb-7 mt-4 flex flex-wrap gap-1.5">
              {group.programmes.map((programme) => (
                <li key={programme} className="rounded-2xl bg-white/80 px-3.5 py-1.5 text-[0.9375rem] font-medium leading-snug">
                  {programme}
                </li>
              ))}
            </ul>
            <ButtonLink href={`/contact?programme=${group.id}`} className="mt-auto self-start">
              Ask about these
            </ButtonLink>
          </div>
        </div>
      ))}
    </div>
  );
}

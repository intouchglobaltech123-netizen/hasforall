"use client";

import Form from "next/form";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import type { CourseQuery } from "@/models/course.model";
import { Icon } from "./Icon";

type Option = [value: string, label: string];
const levels: Option[] = [["Beginner", "Beginner"], ["Intermediate", "Intermediate"], ["Advanced", "Advanced"]];
const prices: Option[] = [
  ["free", "Free"],
  ["under-500", "Under ₹500"],
  ["500-999", "₹500 to ₹999"],
  ["1000-4999", "₹1,000 to ₹4,999"],
  ["5000-up", "₹5,000 and above"],
];
const languages: Option[] = [["English", "English"], ["Tamil", "Tamil"]];
const sorts: Option[] = [
  ["featured", "Featured"],
  ["newest", "Recently updated"],
  ["price-low", "Price, low to high"],
  ["price-high", "Price, high to low"],
  ["title", "Title, A to Z"],
];

/** A small rounded menu. It turns blue once it narrows the list. */
function Menu({ name, label, any, options, value }: { name: string; label: string; any?: string; options: Option[]; value?: string }) {
  return (
    <span className="relative block">
      <select
        name={name}
        aria-label={label}
        defaultValue={value ?? ""}
        className={`pick h-11 w-full cursor-pointer truncate rounded-full pl-4 pr-9 text-[0.9375rem] font-medium ring-1 ring-inset transition-colors ${
          any && value ? "is-on bg-sky ring-blue/40" : "bg-white ring-ink/15 hover:ring-ink/40"
        }`}
      >
        {any && <option value="">{any}</option>}
        {options.map(([optionValue, text]) => (
          <option key={optionValue} value={optionValue}>
            {text}
          </option>
        ))}
      </select>
      <Icon name="chevron" className="pointer-events-none absolute right-3.5 top-1/2 size-3.5 -translate-y-1/2" />
    </span>
  );
}

type CourseFiltersProps = { query: CourseQuery; topics: { id: string; name: string }[]; categories: string[] };

/** Works as a plain form without JavaScript, and updates on every change with it. */
export function CourseFilters({ query, topics, categories }: CourseFiltersProps) {
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const typing = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [pending, startTransition] = useTransition();

  // The search button in the header links to #search.
  useEffect(() => {
    if (window.location.hash === "#search") form.current?.querySelector<HTMLInputElement>("[name=q]")?.focus({ preventScroll: true });
  }, []);

  // Links and the back button change the address too, so the controls follow it.
  // The box being typed in is left alone.
  useEffect(() => {
    const controls = form.current?.elements;
    if (!controls) return;
    const shown = {
      q: query.search,
      topic: query.topic,
      sort: query.sort ?? "featured",
      level: query.level,
      price: query.price,
      language: query.language,
      category: query.category,
    };
    for (const [name, value] of Object.entries(shown)) {
      const control = controls.namedItem(name) as HTMLInputElement | HTMLSelectElement | null;
      if (!control || control === document.activeElement) continue;
      if (control.value !== (value ?? "")) control.value = value ?? "";
    }
  }, [query]);

  const apply = () => {
    if (!form.current) return;
    const params = new URLSearchParams();
    new FormData(form.current).forEach((value, key) => {
      if (value && !(key === "sort" && value === "featured")) params.set(key, String(value));
    });
    startTransition(() =>
      router.replace(params.size ? `/courses?${params}` : "/courses", { scroll: false }),
    );
  };
  const extra = [query.level, query.price, query.language, query.category].filter(Boolean).length;
  const [open, setOpen] = useState(extra > 0);
  const active = Object.entries(query).some(([key, value]) => key !== "sort" && value);

  return (
    <Form
      ref={form}
      id="search"
      action="/courses"
      role="search"
      aria-busy={pending}
      onChange={(event) => {
        clearTimeout(typing.current);
        const isSearch = (event.target as HTMLElement).getAttribute("name") === "q";
        typing.current = setTimeout(apply, isSearch ? 350 : 0);
      }}
      onSubmit={(event) => {
        event.preventDefault();
        clearTimeout(typing.current);
        apply();
      }}
    >
      {query.instructor && <input type="hidden" name="instructor" value={query.instructor} />}

      <div className="grid grid-cols-2 gap-2 md:grid-cols-[1fr_auto_auto_auto]">
        <label className="relative col-span-2 block md:col-span-1">
          <span className="sr-only">Search courses</span>
          <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-blue" />
          <input
            type="search"
            name="q"
            defaultValue={query.search}
            placeholder="Search courses"
            className="h-11 w-full rounded-full bg-white pl-10 pr-4 text-[0.9375rem] ring-1 ring-inset ring-ink/15 transition-shadow placeholder:text-ink-soft hover:ring-ink/40"
          />
        </label>
        <div className="max-md:col-span-2 md:w-62">
          <Menu name="topic" label="Topic" any="All topics" options={topics.map(({ id, name }) => [id, name])} value={query.topic} />
        </div>
        <div className="md:w-36 lg:w-44">
          <Menu name="sort" label="Sort by" options={sorts} value={query.sort ?? "featured"} />
        </div>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="more-filters"
          onClick={() => setOpen(!open)}
          className={`flex h-11 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 text-[0.9375rem] font-medium ring-1 ring-inset transition-colors ${
            open ? "bg-ink text-white ring-ink" : "bg-white ring-ink/15 hover:ring-ink/40"
          }`}
        >
          <Icon name="sliders" className="size-4" />
          Filters
          {extra > 0 && <span className="grid size-5 place-items-center rounded-full bg-blue text-xs font-semibold text-white">{extra}</span>}
        </button>
      </div>

      <div id="more-filters" hidden={!open} className="mt-2 grid-cols-2 gap-2 not-[[hidden]]:grid md:grid-cols-4">
        <Menu name="level" label="Level" any="Any level" options={levels} value={query.level} />
        <Menu name="price" label="Price" any="Any price" options={prices} value={query.price} />
        <Menu name="language" label="Language" any="Any language" options={languages} value={query.language} />
        <Menu name="category" label="Category" any="Any category" options={categories.map((name) => [name, name])} value={query.category} />
      </div>
      {active && (
        <Link href="/courses" scroll={false} data-keep-place className="mt-2 inline-flex h-9 items-center gap-1.5 text-[0.9375rem] font-semibold text-blue underline-offset-4 hover:underline">
          <Icon name="close" className="size-3.5" />
          Clear filters
        </Link>
      )}
      <noscript>
        <button type="submit" className="mt-4 min-h-12 rounded-full bg-ink px-6 font-semibold text-white">
          Show courses
        </button>
      </noscript>
    </Form>
  );
}

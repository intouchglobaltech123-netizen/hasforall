"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { LayoutData } from "@/controllers/layout.controller";
import { plural } from "@/lib/format";
import { AccountModel } from "@/models/account.model";
import { site } from "@/models/site.model";
import { HomeLink } from "./HomeLink";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { useAccount } from "./useAccount";

const links = [
  { href: "/programme-2026", label: "2026 programme" },
  { href: "/services", label: "Services" },
  { href: "/instructors", label: "Instructors" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const mobileLinks = [links[0], { href: "/bundles", label: "Bundles" }, ...links.slice(1)];
const row = "flex min-h-[3.375rem] w-full items-center justify-between gap-4 py-2 text-left font-display text-[1.375rem] font-semibold leading-tight";

/** The glass behind each piece, so it stays readable over pictures and text. */
const pill =
  "pointer-events-auto items-center rounded-full bg-white/85 shadow-[0_8px_30px_-12px_rgb(11_16_32/0.35)] ring-1 ring-ink/[0.06] backdrop-blur-xl backdrop-saturate-150";

type OpenMenu = { page: string; name: "courses" | "mobile" } | null;

export function SiteHeader({ topics, courseCount }: LayoutData) {
  const pathname = usePathname();
  const [opened, setOpened] = useState<OpenMenu>(null);
  const [topicsOpen, setTopicsOpen] = useState(false);
  // What was just clicked, so that it lights up before its page has loaded.
  const [picked, setPicked] = useState<string | null>(null);
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setPicked(null);
  }
  const account = useAccount();
  const header = useRef<HTMLElement>(null);
  const coursesButton = useRef<HTMLButtonElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const leaving = useRef<ReturnType<typeof setTimeout>>(undefined);

  // A menu belongs to the page it was opened on, so moving to another page closes it.
  const menu = opened?.page === pathname ? opened.name : null;
  const show = (name: "courses" | "mobile" | null) => {
    clearTimeout(leaving.current);
    setOpened(name && { page: pathname, name });
  };
  const close = () => show(null);
  const pick = (key: string) => {
    close();
    if (key !== pathname) setPicked(key);
  };
  /** On the courses page the search box is already there; elsewhere it takes the cursor when the page opens. */
  const openSearch = () => {
    close();
    document.querySelector<HTMLInputElement>("#search [name=q]")?.focus({ preventScroll: true });
  };

  useEffect(() => {
    if (!menu) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpened(null);
      (menu === "courses" ? coursesButton : mobileButton).current?.focus();
    };
    const onOutside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpened(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    if (menu === "mobile") document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
      document.documentElement.style.overflow = "";
    };
  }, [menu]);

  const hover = {
    onPointerEnter: (event: PointerEvent) => event.pointerType === "mouse" && show("courses"),
    onPointerLeave: (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      clearTimeout(leaving.current);
      leaving.current = setTimeout(() => setOpened((now) => (now?.name === "courses" ? null : now)), 180);
    },
  };
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const current =
    pathname === "/"
      ? "/"
      : isCurrent("/courses") || isCurrent("/bundles")
        ? "/courses"
        : (links.find((link) => isCurrent(link.href))?.href ?? pathname);
  /** Only one item is lit at a time: the open menu, then the item just clicked, then the page itself. */
  const lit = menu === "courses" ? "/courses" : (picked ?? current);
  const mark = (key: string) => ({ "data-on": lit === key || undefined, "aria-current": current === key ? ("page" as const) : undefined });
  const item =
    "flex h-9 items-center whitespace-nowrap rounded-full px-1.5 text-[0.8125rem] font-medium min-[50rem]:px-2 min-[58.5rem]:px-2.5 min-[58.5rem]:text-[0.875rem] min-[84rem]:px-3 min-[84rem]:text-[0.9375rem] transition-colors hover:bg-ink/[0.06] data-on:bg-blue data-on:text-white";

  return (
    <header ref={header} className="pointer-events-none fixed inset-x-0 top-0 z-40 px-4 pt-3 md:px-5 md:pt-4 lg:px-7 min-[80rem]:px-[var(--side)]">
      <a
        href="#main"
        className="pointer-events-auto sr-only rounded-full focus:not-sr-only focus:absolute focus:left-6 focus:top-4 focus:z-50 focus:bg-sun focus:px-5 focus:py-2"
      >
        Skip to content
      </a>

      {/* Three floating pieces: the name, the menu, and the account links. */}
      <div className="relative z-10 flex items-center justify-between gap-3 nav:grid nav:max-lg:gap-1.5 nav:grid-cols-[1fr_auto_1fr]">
        <HomeLink aria-label="HASforall home" onClick={close} className="pointer-events-auto flex shrink-0 items-center rounded-[1.25rem] bg-white px-3.5 py-2 shadow-[0_16px_40px_-18px_rgb(14_27_54/0.45)] ring-1 ring-ink/5 nav:justify-self-start nav:max-lg:px-2.5 min-[90rem]:rounded-3xl min-[90rem]:px-4.5 min-[90rem]:py-2.5">
          <Logo className="h-12 nav:max-lg:h-10 min-[90rem]:h-14" />
        </HomeLink>

        <nav aria-label="Main" className={`${pill} hidden h-12 px-1.5 max-lg:h-11 max-lg:px-1 nav:flex`}>
          <HomeLink onClick={() => pick("/")} {...mark("/")} className={item}>
            Home
          </HomeLink>
          <div {...hover}>
            <button
              ref={coursesButton}
              type="button"
              aria-expanded={menu === "courses"}
              aria-controls="courses-menu"
              {...mark("/courses")}
              onClick={(event) => {
                // A mouse has already opened it by pointing; keyboards and touch toggle it.
                const byMouse = event.detail > 0 && window.matchMedia("(hover: hover)").matches;
                show(menu === "courses" && !byMouse ? null : "courses");
              }}
              className={`${item} gap-1`}
            >
              Courses
              <Icon name="chevron" className={`size-4 transition-transform ${menu === "courses" ? "rotate-180" : ""}`} />
            </button>
          </div>
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => pick(link.href)} {...mark(link.href)} className={item}>
              {link.href === "/programme-2026" ? (
                <span>
                  2026<span className="max-[58.5rem]:sr-only"> programme</span>
                </span>
              ) : (
                link.label
              )}
            </Link>
          ))}
        </nav>

        <div className={`${pill} hidden h-12 gap-0.5 px-1.5 max-lg:h-11 max-lg:px-1 nav:flex nav:justify-self-end`}>
          {account ? (
            <Link href="/account" onClick={() => pick("/account")} {...mark("/account")} className={`${item} gap-2`}>
              <span aria-hidden="true" className="grid size-7 place-items-center rounded-full bg-sky text-[0.8125rem] font-semibold text-blue-deep">
                {account.name[0].toUpperCase()}
              </span>
              <span className="max-w-28 truncate max-lg:max-w-20">{account.name.split(" ")[0]}</span>
              <span className="sr-only">, your account</span>
            </Link>
          ) : (
            <>
              <Link href="/login" onClick={() => pick("/login")} {...mark("/login")} className={item}>
                Log in
              </Link>
              {/* Blue invites people to sign up, except while "Log in" is the one that is lit. */}
              <Link href="/signup" onClick={() => pick("/signup")} aria-current={current === "/signup" ? "page" : undefined} className={`flex h-9 items-center whitespace-nowrap rounded-full px-2.5 text-[0.8125rem] min-[50rem]:px-3 font-semibold min-[58.5rem]:text-[0.875rem] min-[84rem]:px-4 min-[84rem]:text-[0.9375rem] transition-colors ${lit === "/login" ? "hover:bg-ink/[0.06]" : "bg-blue text-white hover:bg-blue-deep"}`}>
                Sign up
              </Link>
            </>
          )}
        </div>

        <button
          ref={mobileButton}
          type="button"
          aria-expanded={menu === "mobile"}
          aria-controls="mobile-menu"
          onClick={() => show(menu === "mobile" ? null : "mobile")}
          className="pointer-events-auto flex h-13 items-center gap-2.5 rounded-full bg-ink pl-4 pr-3.5 text-base font-semibold text-white nav:hidden"
        >
          {menu === "mobile" ? "Close" : "Menu"}
          <span aria-hidden="true" className="relative block h-3 w-4">
            <span className={`absolute inset-x-0 top-0 h-0.5 rounded bg-current transition-transform duration-200 ${menu === "mobile" ? "translate-y-[5px] rotate-45" : ""}`} />
            <span className={`absolute inset-x-0 bottom-0 h-0.5 rounded bg-current transition-transform duration-200 ${menu === "mobile" ? "-translate-y-[5px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      {/* Courses, on tablets and computers */}
      <div id="courses-menu" hidden={menu !== "courses"} {...hover} className="pointer-events-auto mx-auto max-w-[42rem] pt-2 max-nav:hidden">
        <div className="menu-panel rounded-[1.75rem] bg-white p-3 shadow-[0_24px_60px_-12px_rgb(14_27_54/0.4)] ring-1 ring-ink/10">
          <ul className="grid grid-cols-2 gap-x-3">
            {topics.map((topic) => (
              <li key={topic.id}>
                <Link
                  href={`/courses?topic=${topic.id}`}
                  onClick={close}
                  className="flex min-h-12 items-center justify-between gap-4 rounded-2xl px-4 py-2 leading-tight transition-colors hover:bg-sky hover:text-blue-deep"
                >
                  <span className="text-base font-semibold tracking-[-0.02em]">{topic.name}</span>
                  <span className="text-[0.9375rem] text-ink-soft">
                    {topic.count}
                    <span className="sr-only"> courses</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex items-center gap-1 rounded-[1.25rem] bg-mist p-2 text-[0.9375rem] font-semibold">
            <Link href="/courses" onClick={close} className="mr-auto flex h-10 items-center whitespace-nowrap rounded-full bg-blue px-4 text-white transition-colors hover:bg-blue-deep">
              See all {courseCount} courses
            </Link>
            {[
              ["Bundles", "/bundles"],
              ["Free", "/courses?price=free"],
              ["In Tamil", "/courses?language=Tamil"],
            ].map(([label, href]) => (
              <Link key={href} href={href} onClick={close} className="flex h-10 items-center whitespace-nowrap rounded-full px-4 transition-colors hover:bg-white">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Everything, on small screens */}
      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={menu !== "mobile"}
        className="mobile-menu pointer-events-auto fixed inset-x-0 top-0 h-dvh flex-col bg-white not-[[hidden]]:flex nav:hidden!"
      >
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-5 pt-24 md:px-10">
          <Link
            href="/courses#search"
            onClick={openSearch}
            className="flex h-13 items-center gap-3 rounded-full bg-mist px-5 text-ink-soft"
          >
            <Icon name="search" />
            Search {courseCount} courses
          </Link>

          <ul className="mt-3 divide-y divide-line">
            <li>
              <HomeLink onClick={close} {...mark("/")} className={`${row} data-on:text-blue`}>
                Home
                <Icon name="chevron" className="size-5 -rotate-90 text-ink-soft" />
              </HomeLink>
            </li>
            <li>
              <button
                type="button"
                aria-expanded={topicsOpen}
                aria-controls="mobile-topics"
                onClick={() => setTopicsOpen(!topicsOpen)}
                className={`${row} ${current === "/courses" ? "text-blue" : ""}`}
              >
                Courses
                <Icon name="chevron" className={`size-5 text-ink-soft transition-transform duration-200 ${topicsOpen ? "rotate-180" : ""}`} />
              </button>
              <div
                id="mobile-topics"
                inert={!topicsOpen}
                className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${topicsOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden">
                  <ul className="grid gap-x-4 xs:grid-cols-2">
                    {topics.map((topic) => (
                      <li key={topic.id}>
                        <Link href={`/courses?topic=${topic.id}`} onClick={close} className="flex min-h-12 items-center justify-between gap-4 rounded-2xl py-2 leading-tight active:text-blue">
                          <span className="font-semibold">{topic.name}</span>
                          <span className="whitespace-nowrap text-base text-ink-soft">{plural(topic.count, "course")}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 pb-4 pt-2">
                    {[
                      ["All courses", "/courses"],
                      ["Free", "/courses?price=free"],
                      ["In Tamil", "/courses?language=Tamil"],
                    ].map(([label, href]) => (
                      <Link key={href} href={href} onClick={close} className="flex h-11 items-center rounded-full bg-sky px-4 text-base font-semibold text-blue">
                        {label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </li>
            {mobileLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={close} {...mark(link.href)} className={`${row} data-on:text-blue`}>
                  {link.label}
                  <Icon name="chevron" className="size-5 -rotate-90 text-ink-soft" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="on-dark shrink-0 bg-ink px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 text-white md:px-10">
          <a href={site.phoneHref} className="flex min-h-11 items-center justify-between gap-4 whitespace-nowrap text-base [@media(max-height:480px)]:hidden">
            <span className="flex items-center gap-2.5 font-semibold">
              <Icon name="phone" className="size-5 text-sun" />
              {site.phone}
            </span>
            <span className="text-white/80 max-[22.5rem]:hidden">{site.hours}</span>
          </a>
          <div className="mt-2.5 grid grid-cols-2 gap-3 [@media(max-height:480px)]:mt-0">
            {account ? (
              <>
                <Link href="/account" onClick={close} className="flex h-12 items-center justify-center rounded-full bg-white font-semibold text-ink">
                  Your account
                </Link>
                <button type="button" onClick={AccountModel.logOut} className="flex h-12 items-center justify-center rounded-full border border-white/60 font-semibold">
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={close} className="flex h-12 items-center justify-center rounded-full border border-white/60 font-semibold">
                  Log in
                </Link>
                <Link href="/signup" onClick={close} className="flex h-12 items-center justify-center rounded-full bg-white font-semibold text-ink">
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}

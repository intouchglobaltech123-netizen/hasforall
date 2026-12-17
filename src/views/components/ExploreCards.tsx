import Image from "next/image";
import Link from "next/link";
import { Icon } from "./Icon";

/** One question for each main page that the home page does not already cover. The colour continues the picture's backdrop. */
const cards = [
  { href: "/programme-2026", question: "Want one new lesson for every week?", link: "See the 2026 programme", picture: "/topics/year.webp", colour: "#6b98f2" },
  { href: "/services", question: "Need training for your team or school?", link: "See services", picture: "/topics/work.webp", colour: "#273f6a", dark: true },
  { href: "/bundles", question: "Want three courses for a lower price?", link: "See bundles", picture: "/scenes/bundle-habits.webp", colour: "#b6c8ea" },
  { href: "/products", question: "Want a little spark on your desk every day?", link: "See products", picture: "/scenes/products-wide.webp", at: "94% 100%", colour: "#e1e3e7" },
  { href: "/about", question: "Who is behind the academy?", link: "Read our story", picture: "/scenes/about-wide.webp", at: "97% 100%", colour: "#6b97f3" },
  { href: "/contact", question: "Not sure where to start?", link: "Ask the academy", picture: "/topics/soul.webp", colour: "#a6a9ef" },
];

export function ExploreCards({ className = "" }: { className?: string }) {
  return (
    <ul className={`grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4 ${className}`}>
      {cards.map((card) => (
        <li key={card.href}>
          <Link
            href={card.href}
            data-tilt
            className={`group relative flex h-[23rem] flex-col overflow-hidden rounded-[1.75rem] p-6 lg:h-[25rem] 2xl:h-[29rem] 2xl:p-8 ${card.dark ? "on-dark text-white" : "text-ink"}`}
            style={{ backgroundColor: card.colour }}
          >
            {/* The wide pictures stand on their lower edge, so they are lifted clear of the button. */}
            <span
              className={`absolute inset-x-0 aspect-square w-full ${card.at ? "bottom-14 max-h-[72%] [mask-image:linear-gradient(transparent,black_25%,black_92%,transparent)]" : "bottom-0 max-h-[82%] [mask-image:linear-gradient(transparent,black_30%)]"}`}
            >
              <Image src={card.picture} alt="" fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover object-bottom" style={{ objectPosition: card.at }} />
            </span>
            <span className="relative text-2xl font-semibold leading-[1.1] tracking-[-0.03em] text-balance 2xl:text-[1.75rem]">{card.question}</span>
            <span className="relative mt-auto flex items-center justify-between gap-3 rounded-full bg-white py-2.5 pl-5 pr-4 text-base font-semibold leading-tight text-ink transition-colors group-hover:bg-ink group-hover:text-white">
              {card.link}
              <Icon name="chevron" className="size-4 shrink-0 -rotate-90 transition-transform motion-safe:group-hover:translate-x-1" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

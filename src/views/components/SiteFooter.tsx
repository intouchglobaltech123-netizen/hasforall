import Link from "next/link";
import { site } from "@/models/site.model";
import { HomeLink } from "./HomeLink";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

const links = [
  ["Courses", "/courses"],
  ["Bundles", "/bundles"],
  ["Services", "/services"],
  ["Products", "/products"],
  ["Instructors", "/instructors"],
  ["Reviews", "/reviews"],
  ["Gallery", "/about#gallery"],
  ["FAQ", "/faq"],
  ["Contact", "/contact"],
  ["Teach with us", site.teach],
] as const;

const policies = [
  ["Refunds", "/policies/refunds"],
  ["Terms", "/policies/terms"],
  ["Privacy", "/policies/privacy"],
] as const;

const linkStyle = "inline-block py-1 sm:py-0.5 underline-offset-4 hover:text-sun hover:underline";

/** Small on purpose: short rows of links, the name and the contact details. */
export function SiteFooter() {
  const contacts = [
    { icon: "phone", href: site.phoneHref, label: site.phone, note: site.hours },
    { icon: "mail", href: `mailto:${site.email}`, label: site.email },
    { icon: "pin", href: site.mapUrl, label: "179 Calve Subraya Chetty St, Puducherry 605001" },
  ] as const;
  return (
    <footer className="on-dark mx-2.5 mb-2.5 mt-auto rounded-[1.75rem] bg-ink text-[0.875rem] leading-snug 2xl:text-[0.9375rem] text-white/80">
      <div className="shell-framed grid gap-x-10 gap-y-3.5 py-5 md:grid-cols-[1fr_auto] md:items-center xl:grid-cols-[auto_1fr_auto] xl:py-6">
        <div>
          <HomeLink aria-label="HASforall home" className="inline-block rounded-[1.25rem] bg-white px-4 py-2">
            <Logo className="h-12" />
          </HomeLink>
          <p className="mt-2 max-w-[24ch] text-left max-sm:hidden">Happiness and Success Academy, Puducherry</p>
        </div>

        <nav aria-label="Footer" className="max-xl:order-3 max-xl:border-t max-xl:border-white/15 max-xl:pt-3 md:max-xl:col-span-2 xl:justify-self-center">
          <ul className="grid grid-cols-3 gap-x-5 whitespace-nowrap sm:max-xl:grid-cols-5 xl:grid-flow-col xl:grid-cols-none xl:grid-rows-3 xl:gap-x-6 2xl:gap-x-10">
            {links.map(([label, href]) => (
              <li key={label}>
                {href.startsWith("http") ? (
                  <a href={href} className={linkStyle}>
                    {label}
                  </a>
                ) : (
                  <Link href={href} className={linkStyle}>
                    {label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <address className="not-italic">
          <ul>
            {contacts.map((contact) => (
              <li key={contact.icon} className="flex items-center gap-2.5">
                <Icon name={contact.icon} className="size-4 shrink-0 text-sun" />
                <span>
                  <a href={contact.href} className={linkStyle}>
                    {contact.label}
                  </a>
                  {"note" in contact && <span className="ml-2.5 whitespace-nowrap text-white/60">{contact.note}</span>}
                </span>
              </li>
            ))}
          </ul>
        </address>
      </div>

      <div className="border-t border-white/15">
        <div className="shell-framed flex flex-wrap items-center justify-between gap-x-6 py-0.5">
          <p className="py-1">&copy; 2026 HAS Academy</p>
          <ul className="flex items-center gap-x-4 sm:gap-x-5">
            {policies.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className={linkStyle}>
                  {label}
                </Link>
              </li>
            ))}
            <li className="-mr-2.5 flex">
              <a href={site.facebook} aria-label="Facebook" className="grid size-10 place-items-center rounded-full hover:bg-white/10 hover:text-sun">
                <Icon name="facebook" className="size-[1.125rem]" />
              </a>
              <a href={site.linkedin} aria-label="LinkedIn" className="grid size-10 place-items-center rounded-full hover:bg-white/10 hover:text-sun">
                <Icon name="linkedin" className="size-[1.125rem]" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

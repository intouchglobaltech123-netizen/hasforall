import Image from "next/image";
import Link from "next/link";
import type { PageController } from "@/controllers/page.controller";
import { formatNumber, formatPrice, plural } from "@/lib/format";
import { ButtonLink } from "@/views/components/Button";
import { Headline } from "@/views/components/Headline";
import { PageIntro } from "@/views/components/PageIntro";
import { Price } from "@/views/components/Price";

const pictures = ["/scenes/bundle-habits.webp", "/scenes/bundle-abundance.webp"];

export function BundlesView({ bundles }: { bundles: ReturnType<typeof PageController.bundles> }) {
  return (
    <>
      <PageIntro title="Course bundles">
        <p>Three courses in one purchase.</p>
      </PageIntro>
      {bundles.map((bundle, index) => (
          <section key={bundle.name} className="inset-panel mb-2 grid overflow-hidden rounded-[1.75rem] bg-mist md:mb-2.5 lg:grid-cols-2" aria-label={bundle.name}>
            <div className={`relative min-h-80 lg:min-h-[40rem] ${index % 2 ? "lg:order-2" : ""}`}>
              <Image src={pictures[index % pictures.length]} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col justify-center px-5 py-12 md:px-10 lg:py-16 2xl:px-16">
              <Headline size="panel">{bundle.name}</Headline>
              <p className="mt-4 text-3xl font-semibold">{formatPrice(bundle.price)}</p>
              <p className="mt-2 text-ink-soft">
                {bundle.saving > 0 && `${formatPrice(bundle.saving)} less than buying the courses one by one. `}
                Access for {bundle.accessDays >= 730 ? `${formatNumber(bundle.accessDays)} days (about ${Math.round(bundle.accessDays / 365)} years)` : `${bundle.accessDays} days`}
                ; single courses have lifetime access.
              </p>
              <ul className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
                {bundle.courses.map((course) => (
                  <li key={course.id} className="flex items-center gap-4 py-3.5">
                    <span className="flex-1 leading-snug">
                      <Link href={`/courses/${course.slug}`} className="font-semibold underline-offset-4 hover:underline">
                        {course.title}
                      </Link>
                      <span className="block text-base text-ink-soft">{plural(course.lessons, "lesson")}</span>
                    </span>
                    <Price price={course.price} className="shrink-0" />
                  </li>
                ))}
              </ul>
              <ButtonLink href={bundle.url} className="mt-8 self-start">
                Buy the {bundle.name}
              </ButtonLink>
            </div>
          </section>
      ))}
      <div className="h-16 md:h-24" />
    </>
  );
}

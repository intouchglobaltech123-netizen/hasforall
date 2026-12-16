import type { Faq } from "@/models/faq.model";
import { ButtonLink } from "@/views/components/Button";
import { Headline } from "@/views/components/Headline";
import { PageIntro } from "@/views/components/PageIntro";

export function FaqView({ faqs }: { faqs: Faq[] }) {
  return (
    <>
      <PageIntro title="Questions and answers" />
      <div className="shell pb-24">
        <div className="max-w-3xl divide-y divide-line border-y border-line">
          {faqs.map((faq) => (
            <details key={faq.question} className="group">
              <summary className="flex list-none items-baseline justify-between gap-6 py-5 text-xl font-semibold leading-snug hover:text-blue sm:text-2xl [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span aria-hidden="true" className="shrink-0 text-3xl leading-none transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-[62ch] pb-6 text-ink-soft">{faq.answer}</p>
            </details>
          ))}
        </div>
        <Headline size="small" className="mt-16">
          Still not sure?
        </Headline>
        <ButtonLink href="/contact" className="mt-5">
          Send a question
        </ButtonLink>
      </div>
    </>
  );
}

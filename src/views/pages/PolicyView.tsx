import type { Policy } from "@/models/policy.model";
import { PageIntro } from "@/views/components/PageIntro";

export function PolicyView({ policy }: { policy: Policy }) {
  return (
    <>
      <PageIntro title={policy.title}>
        <p>
          This is a summary. The{" "}
          <a href={policy.sourceUrl} className="text-ink underline underline-offset-4 hover:text-blue">
            full wording on hasforall.com
          </a>{" "}
          is what applies.
        </p>
      </PageIntro>
      <dl className="shell grid max-w-none gap-8 pb-24">
        {policy.sections.map((section) => (
          <div key={section.heading} className="grid gap-1 border-t border-line pt-6 md:grid-cols-[16rem_1fr] md:gap-10">
            <dt className="text-xl font-bold leading-snug">{section.heading}</dt>
            <dd className="max-w-[62ch]">{section.body}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

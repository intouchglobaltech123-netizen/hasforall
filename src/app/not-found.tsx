import { ButtonLink } from "@/views/components/Button";
import { PageIntro } from "@/views/components/PageIntro";

export default function NotFound() {
  return (
    <div className="pb-24">
      <PageIntro title="This page does not exist">
        <p>The address may have changed. The course you want is probably in the catalogue.</p>
      </PageIntro>
      <div className="shell">
        <ButtonLink href="/courses">Search the courses</ButtonLink>
      </div>
    </div>
  );
}

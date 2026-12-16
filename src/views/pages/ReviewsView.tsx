import type { PageController } from "@/controllers/page.controller";
import { PageIntro } from "@/views/components/PageIntro";
import { ReviewList } from "@/views/components/ReviewList";

export function ReviewsView({ reviews, sourceUrl }: ReturnType<typeof PageController.reviews>) {
  return (
    <>
      <PageIntro title="What people say about the academy">
        <p>
          {reviews.length} learners, in short. Their full reviews are{" "}
          <a href={sourceUrl} className="text-ink underline underline-offset-4 hover:text-blue">
            on hasforall.com
          </a>
          .
        </p>
      </PageIntro>
      <div className="shell pb-20">
        <ReviewList reviews={reviews} />
      </div>
    </>
  );
}

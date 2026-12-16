import type { Review } from "@/models/review.model";

export function ReviewList({ reviews, className = "" }: { reviews: Review[]; className?: string }) {
  return (
    <ul className={`gap-3 sm:columns-2 lg:columns-3 lg:gap-4 ${className}`}>
      {reviews.map((review) => (
        <li key={review.name} className="mb-3 break-inside-avoid rounded-3xl bg-mist p-6 lg:mb-4 lg:p-7">
          <p className="text-xl font-medium leading-[1.3] tracking-[-0.015em]">{review.summary}</p>
          <p className="mt-6 font-semibold leading-tight">{review.name}</p>
          <p className="text-base text-ink-soft">{review.about}</p>
        </li>
      ))}
    </ul>
  );
}

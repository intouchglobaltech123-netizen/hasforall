import type { Review } from "@/models/review.model";

/** Every card is as tall as the one with the most words, with the name at its foot. */
export function ReviewList({ reviews, className = "" }: { reviews: Review[]; className?: string }) {
  return (
    <ul className={`grid auto-rows-fr gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4 ${className}`}>
      {reviews.map((review) => (
        <li key={review.name} data-tilt className="flex flex-col rounded-3xl bg-mist p-6 lg:p-7">
          <p className="text-left text-xl font-medium leading-[1.3] tracking-[-0.015em]">{review.summary}</p>
          <div className="mt-auto pt-6">
            <p className="font-semibold leading-tight">{review.name}</p>
            <p className="text-left text-base text-ink-soft">{review.about}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

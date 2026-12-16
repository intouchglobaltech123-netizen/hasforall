import reviews from "./data/reviews.json";

/** What learners said on hasforall.com, summarised. These are not their exact words. */
export type Review = { name: string; about: string; summary: string };

export const ReviewModel = {
  all: (): Review[] => reviews,
  sourceUrl: "https://www.hasforall.com/",
};

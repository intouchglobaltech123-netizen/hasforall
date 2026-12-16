import type { Metadata } from "next";
import { PageController } from "@/controllers/page.controller";
import { ReviewsView } from "@/views/pages/ReviewsView";

export const metadata: Metadata = {
  title: "Reviews",
  description: "What 16 learners say about Happiness and Success Academy.",
};

export default function Page() {
  return <ReviewsView {...PageController.reviews()} />;
}

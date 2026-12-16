import type { Metadata } from "next";
import { PageController } from "@/controllers/page.controller";
import { FaqView } from "@/views/pages/FaqView";

export const metadata: Metadata = {
  title: "Questions and answers",
  description: "Access, refunds, languages and teaching on HASforall.",
};

export default function Page() {
  return <FaqView faqs={PageController.faq()} />;
}

import type { Metadata } from "next";
import { PageController } from "@/controllers/page.controller";
import { AboutView } from "@/views/pages/AboutView";

export const metadata: Metadata = {
  title: "About the academy",
  description: "Happiness and Success Academy, founded by Dr. Poorani in Puducherry.",
};

export default function Page() {
  return <AboutView {...PageController.about()} />;
}

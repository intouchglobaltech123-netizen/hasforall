import type { Metadata } from "next";
import { PageController } from "@/controllers/page.controller";
import { BundlesView } from "@/views/pages/BundlesView";

export const metadata: Metadata = {
  title: "Course bundles",
  description: "The Habits Bundle and the Abundance Bundle: three courses in one purchase.",
};

export default function Page() {
  return <BundlesView bundles={PageController.bundles()} />;
}

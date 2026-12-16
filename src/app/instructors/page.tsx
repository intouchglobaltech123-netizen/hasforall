import type { Metadata } from "next";
import { PageController } from "@/controllers/page.controller";
import { InstructorsView } from "@/views/pages/InstructorsView";

export const metadata: Metadata = {
  title: "Instructors",
  description: "Meet Dr. Poorani and the coaches who teach on HASforall.",
};

export default function Page() {
  return <InstructorsView instructors={PageController.instructors()} />;
}

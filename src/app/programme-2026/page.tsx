import type { Metadata } from "next";
import { ProgrammeController } from "@/controllers/programme.controller";
import { ProgrammeView } from "@/views/pages/ProgrammeView";

export const metadata: Metadata = {
  title: "2026 programme",
  description: "One course for every week of 2026, in six parts. Pick a day to see that week's lesson.",
};

export default function Page() {
  return <ProgrammeView {...ProgrammeController.year2026()} />;
}

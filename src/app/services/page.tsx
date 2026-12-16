import type { Metadata } from "next";
import { PageController } from "@/controllers/page.controller";
import { ServicesView } from "@/views/pages/ServicesView";

export const metadata: Metadata = {
  title: "Training and private sessions",
  description: "Programmes for companies, colleges and schools, and clarity, healing and tarot sessions.",
};

export default function Page() {
  return <ServicesView {...PageController.services()} />;
}

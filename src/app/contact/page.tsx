import type { Metadata } from "next";
import { PageController } from "@/controllers/page.controller";
import { ContactView } from "@/views/pages/ContactView";

export const metadata: Metadata = {
  title: "Contact",
  description: "Call, write to or visit Happiness and Success Academy in Puducherry.",
};

export default async function Page({ searchParams }: PageProps<"/contact">) {
  const { course } = await searchParams;
  return <ContactView {...PageController.contact(typeof course === "string" ? course : undefined)} />;
}

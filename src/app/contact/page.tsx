import type { Metadata } from "next";
import { PageController } from "@/controllers/page.controller";
import { ContactView } from "@/views/pages/ContactView";

export const metadata: Metadata = {
  title: "Contact",
  description: "Call, write to or visit Happiness and Success Academy in Puducherry.",
};

export default async function Page({ searchParams }: PageProps<"/contact">) {
  const { course, programme } = await searchParams;
  const one = (value: string | string[] | undefined) => (typeof value === "string" ? value : undefined);
  return <ContactView {...PageController.contact({ course: one(course), programme: one(programme) })} />;
}

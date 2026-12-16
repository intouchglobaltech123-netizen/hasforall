import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageController } from "@/controllers/page.controller";
import { PolicyView } from "@/views/pages/PolicyView";

export const generateStaticParams = () => PageController.policySlugs();

export async function generateMetadata({ params }: PageProps<"/policies/[slug]">): Promise<Metadata> {
  return { title: PageController.policy((await params).slug)?.title };
}

export default async function Page({ params }: PageProps<"/policies/[slug]">) {
  const policy = PageController.policy((await params).slug);
  if (!policy) notFound();
  return <PolicyView policy={policy} />;
}

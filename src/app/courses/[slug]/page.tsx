import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CourseController } from "@/controllers/course.controller";
import { plural } from "@/lib/format";
import { CourseView } from "@/views/pages/CourseView";

export const generateStaticParams = () => CourseController.slugs();

export async function generateMetadata({ params }: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const data = CourseController.detail((await params).slug);
  if (!data) return {};
  const { title, subtitle, lessons, level, language } = data.course;
  return {
    title: [title, subtitle].filter(Boolean).join(", "),
    description: `${title}: ${plural(lessons, "lesson")}, ${level.toLowerCase()} level, in ${language}, with lifetime access.`,
  };
}

export default async function Page({ params }: PageProps<"/courses/[slug]">) {
  const data = CourseController.detail((await params).slug);
  if (!data) notFound();
  return <CourseView {...data} />;
}

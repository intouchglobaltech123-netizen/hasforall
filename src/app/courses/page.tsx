import type { Metadata } from "next";
import { CourseController } from "@/controllers/course.controller";
import { CoursesView } from "@/views/pages/CoursesView";

export const metadata: Metadata = {
  title: "Courses",
  description: "Search and filter every HASforall course by topic, level, price and language.",
};

export default async function Page({ searchParams }: PageProps<"/courses">) {
  return <CoursesView {...CourseController.list(await searchParams)} />;
}

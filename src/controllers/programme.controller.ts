import { CourseModel } from "@/models/course.model";
import { ProgrammeModel } from "@/models/programme.model";

/** The small shape the 3D year needs in the browser. */
export type JourneyWeek = {
  week: number;
  title: string;
  subtitle: string | null;
  slug: string;
  price: number;
};

export type JourneyPart = {
  title: string;
  slug: string;
  price: number;
  firstWeek: number;
  lastWeek: number;
  weeks: JourneyWeek[];
};

export const ProgrammeController = {
  year2026() {
    const parts: JourneyPart[] = ProgrammeModel.parts().map((part) => ({
      title: part.course.title,
      slug: part.course.slug,
      price: part.course.price,
      firstWeek: part.firstWeek,
      lastWeek: part.lastWeek,
      weeks: part.weeklyCourses.map((course, index) => ({
        week: part.firstWeek + index,
        title: course.title,
        subtitle: course.subtitle,
        slug: course.slug,
        price: course.price,
      })),
    }));

    return { parts, earlier: CourseModel.findMany([8, 3, 97, 60]) };
  },
};

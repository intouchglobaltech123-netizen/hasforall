import { CourseModel } from "@/models/course.model";
import { InstructorModel } from "@/models/instructor.model";
import { ProgrammeModel } from "@/models/programme.model";
import { ReviewModel } from "@/models/review.model";
import { TopicModel } from "@/models/topic.model";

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

export const HomeController = {
  index() {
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

    const topics = TopicModel.all().map((topic) => ({
      ...topic,
      count: CourseModel.byTopic(topic.id).length,
    }));

    return {
      parts,
      topics,
      courseCount: CourseModel.count(),
      picks: CourseModel.query({}).slice(0, 8),
      latest: CourseModel.latest(10),
      reviews: ReviewModel.all().filter((_, index) => [1, 6, 8, 11, 12, 14].includes(index)),
      reviewCount: ReviewModel.all().length,
      instructors: InstructorModel.all(),
      challenges: CourseModel.all().filter((course) => course.subtitle?.startsWith("21")),
      trainerCourses: CourseModel.findMany([1, 25, 48, 87, 72]),
    };
  },
};
export type HomeData = ReturnType<typeof HomeController.index>;

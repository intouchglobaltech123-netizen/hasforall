import { CourseModel } from "@/models/course.model";
import { InstructorModel } from "@/models/instructor.model";
import { ReviewModel } from "@/models/review.model";
import { TopicModel } from "@/models/topic.model";

export const HomeController = {
  index() {
    const topics = TopicModel.all().map((topic) => ({
      ...topic,
      count: CourseModel.byTopic(topic.id).length,
    }));

    return {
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

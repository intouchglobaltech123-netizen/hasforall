import parts from "./data/programme-2026.json";
import { CourseModel, type Course } from "./course.model";

/** The 2026 programme: six parts, each a run of weeks with one course a week. */
export type ProgrammePart = {
  course: Course;
  firstWeek: number;
  lastWeek: number;
  weeklyCourses: Course[];
};

export const ProgrammeModel = {
  parts: (): ProgrammePart[] =>
    parts.map((part) => ({
      course: CourseModel.find(part.courseId)!,
      firstWeek: part.firstWeek,
      lastWeek: part.lastWeek,
      weeklyCourses: CourseModel.findMany(part.weeklyCourseIds),
    })),
};

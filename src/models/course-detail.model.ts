import details from "./data/course-details.json";

/** Description and lesson outline, for the courses where they have been brought over. */
export type CourseDetail = {
  summary: string;
  points: string[];
  audience?: string;
  outline: { title: string; lessons: number }[];
  /** Sign-up form for a free introduction. */
  introUrl?: string;
  review?: { stars: number; summary: string };
};

export const CourseDetailModel = {
  find: (courseId: number): CourseDetail | null =>
    (details as Record<string, CourseDetail>)[String(courseId)] ?? null,
};

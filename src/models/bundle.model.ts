import { CourseModel, type Course } from "./course.model";

type BundleRecord = {
  name: string;
  price: number;
  accessDays: number;
  courseIds: number[];
  url: string;
};

export type Bundle = Omit<BundleRecord, "courseIds"> & {
  courses: Course[];
  /** What the same courses cost when bought one by one. */
  separatePrice: number;
};

const records: BundleRecord[] = [
  {
    name: "Habits Bundle",
    price: 1499,
    accessDays: 30,
    courseIds: [30, 47, 90],
    url: "https://www.hasforall.com/bundle_details/2/habits-bundle",
  },
  {
    name: "Abundance Bundle",
    price: 6499,
    accessDays: 3650,
    courseIds: [13, 23, 49],
    url: "https://www.hasforall.com/bundle_details/3/abundance-bundle",
  },
];

export const BundleModel = {
  all: (): Bundle[] =>
    records.map(({ courseIds, ...bundle }) => {
      const courses = CourseModel.findMany(courseIds);
      return {
        ...bundle,
        courses,
        separatePrice: courses.reduce((total, course) => total + course.price, 0),
      };
    }),
};

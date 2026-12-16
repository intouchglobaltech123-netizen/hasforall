import pictures from "./data/course-pictures.json";
import records from "./data/courses.json";
import type { TopicId } from "./topic.model";

export type Level = "Beginner" | "Intermediate" | "Advanced";

type CourseRecord = {
  id: number;
  title: string;
  subtitle: string | null;
  /** Title exactly as it appears on hasforall.com. */
  sourceTitle: string;
  topic: TopicId;
  category: string;
  /** Rupees. 0 means free. */
  price: number;
  originalPrice: number | null;
  level: Level;
  instructor: string | null;
  lessons: number;
  language: "English" | "Tamil";
  updated: string;
  enrolled: number;
  /** Copied from the site. Not shown: many values look wrong. */
  durationOnSite: string | null;
  /** Live course page, where payment happens. */
  url: string;
};

/** The academy's own course picture: "wide" is 8 by 5. */
export type CoursePicture = { src: string; shape: "wide" | "square" };

/** picture is null when the live site has none. */
export type Course = CourseRecord & { slug: string; picture: CoursePicture | null };

export type PriceBand = "free" | "under-500" | "500-999" | "1000-4999" | "5000-up";
export type CourseSort = "featured" | "price-low" | "price-high" | "newest" | "title";

export type CourseQuery = {
  search?: string;
  topic?: TopicId;
  level?: Level;
  price?: PriceBand;
  language?: Course["language"];
  instructor?: string;
  /** The academy's own category. */
  category?: string;
  sort?: CourseSort;
};

const slugify = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const PICTURES = "https://www.hasforall.com/uploads/thumbnails/course_thumbnails/optimized/course_thumbnail_default-new_";

function pictureOf(id: number): CoursePicture | null {
  for (const shape of ["wide", "square"] as const) {
    const file = (pictures[shape] as Record<string, string>)[id];
    if (file) return { src: `${PICTURES}${file}.jpg`, shape };
  }
  return null;
}

/** Listings with no lessons (ID 161, a duplicate) are kept in the data but not shown. */
const courses: Course[] = (records as CourseRecord[])
  .filter((course) => course.lessons > 0)
  .map((course) => ({
    ...course,
    picture: pictureOf(course.id),
    slug: `${slugify([course.title, course.subtitle ?? ""].join(" "))}-${course.id}`,
  }));

const byId = new Map(courses.map((course) => [course.id, course]));

const priceTests: Record<PriceBand, (price: number) => boolean> = {
  free: (price) => price === 0,
  "under-500": (price) => price > 0 && price < 500,
  "500-999": (price) => price >= 500 && price < 1000,
  "1000-4999": (price) => price >= 1000 && price < 5000,
  "5000-up": (price) => price >= 5000,
};

/** Shown first when no sort is chosen. Train the Trainer and the 365 days are the academy's top courses. */
const featuredIds = [1, 8, 23, 90, 100, 22, 9, 15, 24, 47, 25, 11, 49];
const featuredRank = (course: Course) => {
  const index = featuredIds.indexOf(course.id);
  return index === -1 ? featuredIds.length : index;
};

const sorters: Record<CourseSort, (a: Course, b: Course) => number> = {
  featured: (a, b) => featuredRank(a) - featuredRank(b) || b.enrolled - a.enrolled || a.id - b.id,
  "price-low": (a, b) => a.price - b.price || a.id - b.id,
  "price-high": (a, b) => b.price - a.price || a.id - b.id,
  newest: (a, b) => Date.parse(b.updated) - Date.parse(a.updated) || b.id - a.id,
  title: (a, b) => a.title.localeCompare(b.title, "en", { numeric: true }),
};

function matchesSearch(course: Course, search: string) {
  const haystack = [course.title, course.subtitle, course.sourceTitle, course.instructor]
    .join(" ")
    .toLowerCase();
  return search
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

export const CourseModel = {
  all: () => courses,
  count: () => courses.length,
  find: (id: number) => byId.get(id),
  findMany: (ids: number[]) =>
    ids.map((id) => byId.get(id)).filter((course): course is Course => Boolean(course)),
  findBySlug: (slug: string) => courses.find((course) => course.slug === slug),
  byTopic: (topic: TopicId) => courses.filter((course) => course.topic === topic),
  categories: () => [...new Set(courses.map((course) => course.category))].sort(),
  /** The courses added most recently. */
  latest: (limit: number) => [...courses].sort((a, b) => b.id - a.id).slice(0, limit),
  countByInstructor: (name: string) =>
    courses.filter((course) => course.instructor === name).length,
  query({ search, topic, level, price, language, instructor, category, sort = "featured" }: CourseQuery) {
    return courses
      .filter(
        (course) =>
          (!topic || course.topic === topic) &&
          (!level || course.level === level) &&
          (!price || priceTests[price](course.price)) &&
          (!language || course.language === language) &&
          (!instructor || course.instructor === instructor) &&
          (!category || course.category === category) &&
          (!search || matchesSearch(course, search)),
      )
      .sort(sorters[sort]);
  },
};

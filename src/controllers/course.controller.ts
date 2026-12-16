import {
  CourseModel,
  type CourseQuery,
  type CourseSort,
  type Level,
  type PriceBand,
} from "@/models/course.model";
import { CourseDetailModel } from "@/models/course-detail.model";
import { TopicModel } from "@/models/topic.model";
import { BundleModel } from "@/models/bundle.model";

export type SearchParams = Record<string, string | string[] | undefined>;

const PAGE_SIZE = 24;
const levels: Level[] = ["Beginner", "Intermediate", "Advanced"];
const priceBands: PriceBand[] = ["free", "under-500", "500-999", "1000-4999", "5000-up"];
const sorts: CourseSort[] = ["featured", "price-low", "price-high", "newest", "title"];

const first = (value: string | string[] | undefined) =>
  (Array.isArray(value) ? value[0] : value)?.trim() || undefined;
const oneOf = <T extends string>(value: string | undefined, allowed: T[]) =>
  allowed.find((item) => item === value);

/** Turns untrusted URL parameters into a query the model understands. */
function parseQuery(params: SearchParams): CourseQuery {
  const topic = first(params.topic);
  return {
    search: first(params.q)?.slice(0, 80),
    topic: topic && TopicModel.isTopicId(topic) ? topic : undefined,
    level: oneOf(first(params.level), levels),
    price: oneOf(first(params.price), priceBands),
    language: oneOf(first(params.language), ["English", "Tamil"]),
    instructor: first(params.instructor)?.slice(0, 80),
    category: oneOf(first(params.category), CourseModel.categories()),
    sort: oneOf(first(params.sort), sorts),
  };
}

export const CourseController = {
  list(params: SearchParams) {
    const query = parseQuery(params);
    const matches = CourseModel.query(query);
    const requested = Number.parseInt(first(params.show) ?? "", 10);
    const show = Number.isFinite(requested) ? Math.max(PAGE_SIZE, requested) : PAGE_SIZE;
    return {
      query,
      courses: matches.slice(0, show),
      total: matches.length,
      nextShow: matches.length > show ? show + PAGE_SIZE : null,
      categories: CourseModel.categories(),
      topics: TopicModel.all().map(({ id, name }) => ({ id, name })),
    };
  },

  detail(slug: string) {
    const course = CourseModel.findBySlug(slug);
    if (!course) return null;
    const siblings = CourseModel.byTopic(course.topic).filter((item) => item.id !== course.id);
    const sameTitle = CourseModel.all().filter(
      (item) => item.id !== course.id && item.title === course.title,
    );
    const distance = (id: number) => Math.abs(id - course.id);
    const related = [
      ...sameTitle,
      ...siblings
        .filter((item) => !sameTitle.includes(item))
        .sort((a, b) => distance(a.id) - distance(b.id)),
    ].slice(0, 4);
    return {
      course,
      detail: CourseDetailModel.find(course.id),
      topic: TopicModel.find(course.topic),
      related,
      bundles: BundleModel.all().filter((bundle) =>
        bundle.courses.some((item) => item.id === course.id),
      ),
    };
  },

  slugs: () => CourseModel.all().map((course) => ({ slug: course.slug })),

  /** GET /api/courses */
  apiList(url: URL) {
    const courses = CourseModel.query(parseQuery(Object.fromEntries(url.searchParams)));
    return { total: courses.length, courses };
  },
};

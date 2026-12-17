import { BundleModel } from "@/models/bundle.model";
import { CourseModel } from "@/models/course.model";
import { EnquiryModel } from "@/models/enquiry.model";
import { FaqModel } from "@/models/faq.model";
import { InstructorModel } from "@/models/instructor.model";
import { PolicyModel } from "@/models/policy.model";
import { ProductModel } from "@/models/product.model";
import { ReviewModel } from "@/models/review.model";
import { ServiceModel } from "@/models/service.model";
import { academyFigures, galleryPhotos, trainingMethods } from "@/models/site.model";

export const PageController = {
  bundles: () =>
    BundleModel.all().map((bundle) => ({
      ...bundle,
      saving: bundle.separatePrice - bundle.price,
    })),

  instructors: () =>
    InstructorModel.all().map((instructor) => ({
      ...instructor,
      courses: InstructorModel.courses(instructor.name),
      /** For someone with many courses: the first few, in the order of the courses page. */
      topCourses: CourseModel.query({ instructor: instructor.name }).slice(0, 4),
    })),

  about: () => ({
    trainingMethods,
    figures: [...academyFigures, [String(CourseModel.count()), "online courses"] as const],
    photos: galleryPhotos,
  }),

  services: () => ({ groups: ServiceModel.programmeGroups(), sessions: ServiceModel.sessions() }),
  products: () => ProductModel.all(),
  reviews: () => ({ reviews: ReviewModel.all(), sourceUrl: ReviewModel.sourceUrl }),

  faq: () => FaqModel.all(),

  policy: (slug: string) => PolicyModel.find(slug) ?? null,
  policySlugs: () => PolicyModel.all().map(({ slug }) => ({ slug })),

  contact: ({ course: courseSlug, programme }: { course?: string; programme?: string } = {}) => {
    const group = programme ? ServiceModel.findGroup(programme) : undefined;
    const course = courseSlug ? CourseModel.findBySlug(courseSlug) : undefined;
    return {
      canDeliver: EnquiryModel.canDeliver(),
      startingMessage: course
        ? `I would like to know more about ${[course.title, course.subtitle].filter(Boolean).join(", ")}.`
        : group
          ? `I would like to know more about the programmes for: ${group.title}.`
          : "",
    };
  },
};

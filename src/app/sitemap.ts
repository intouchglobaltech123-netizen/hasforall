import type { MetadataRoute } from "next";
import { CourseController } from "@/controllers/course.controller";
import { PageController } from "@/controllers/page.controller";
import { site } from "@/models/site.model";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/courses", "/programme-2026", "/bundles", "/instructors", "/services", "/products", "/reviews", "/about", "/faq", "/contact"];
  const courses = CourseController.slugs().map(({ slug }) => `/courses/${slug}`);
  const policies = PageController.policySlugs().map(({ slug }) => `/policies/${slug}`);
  return [...pages, ...courses, ...policies].map((path) => ({ url: `${site.url}${path}` }));
}

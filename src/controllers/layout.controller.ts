import { CourseModel } from "@/models/course.model";
import { TopicModel, type TopicId } from "@/models/topic.model";

export type NavTopic = { id: TopicId; name: string; summary: string; count: number };

/** What the header and footer show on every page. */
export const LayoutController = {
  index() {
    const featured = CourseModel.find(1)!;
    return {
      courseCount: CourseModel.count(),
      topics: TopicModel.all().map(
        (topic): NavTopic => ({
          id: topic.id,
          name: topic.name,
          summary: topic.summary,
          count: CourseModel.byTopic(topic.id).length,
        }),
      ),
      featured: { title: featured.title, slug: featured.slug, price: featured.price, lessons: featured.lessons },
    };
  },
};
export type LayoutData = ReturnType<typeof LayoutController.index>;

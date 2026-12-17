import { CourseModel } from "@/models/course.model";
import { TopicModel, type TopicId } from "@/models/topic.model";

export type NavTopic = { id: TopicId; name: string; summary: string; count: number };

/** What the header and footer show on every page. */
export const LayoutController = {
  index() {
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
    };
  },
};
export type LayoutData = ReturnType<typeof LayoutController.index>;

import type { CSSProperties } from "react";
import type { Course } from "@/models/course.model";
import { TopicModel } from "@/models/topic.model";
import { coverArt, thickness, titleScale } from "./coverArt";

/** A course drawn as a hardback. Its thickness comes from the number of lessons. */
export function Book({ course }: { course: Course }) {
  const { cover, onCover, accents } = TopicModel.find(course.topic);
  const depth = Math.round(8 + thickness(course.lessons) * 40);
  return (
    <div className="book-scene" aria-hidden="true">
      <div className="book" style={{ "--depth": `${depth}px` } as CSSProperties}>
        <div className="book-back" style={{ backgroundColor: cover }} />
        <div className="book-edge" />
        <div className="book-page" />
        <div className="book-cover" style={{ backgroundColor: cover, color: onCover }}>
          <div className="book-title absolute inset-x-[12%] top-[9%]" style={{ fontSize: `${titleScale(course.title) * 100}cqw` }}>
            {course.title}
          </div>
          <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-[56%] w-full">
            {coverArt[course.topic].map((shape) => (
              <path key={shape.path} d={shape.path} fill={accents[shape.accent]} />
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
}

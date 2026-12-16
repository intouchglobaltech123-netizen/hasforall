import type { CSSProperties } from "react";
import type { Course } from "@/models/course.model";
import { TopicModel } from "@/models/topic.model";
import { CoverPicture } from "./CoverPicture";
import { coverArt, thickness, titleScale } from "./coverArt";

/** A course as a hardback, with the academy's own picture on the cover. Its thickness comes from the number of lessons. */
export function Book({ course }: { course: Course }) {
  const { cover, onCover, accents } = TopicModel.find(course.topic);
  const depth = Math.round(8 + thickness(course.lessons) * 40);
  const square = course.picture?.shape === "square";
  const pattern = (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-[56%] w-full">
      {coverArt[course.topic].map((shape) => (
        <path key={shape.path} d={shape.path} fill={accents[shape.accent]} />
      ))}
    </svg>
  );
  return (
    <div className="book-scene" aria-hidden="true">
      <div className="book" style={{ "--depth": `${depth}px` } as CSSProperties}>
        <div className="book-back" style={{ backgroundColor: cover }} />
        <div className="book-edge" />
        <div className="book-page" />
        <div className="book-cover" style={{ backgroundColor: cover, color: onCover }}>
          <div
            className={`book-title absolute inset-x-[12%] ${square ? "top-[5%]" : "top-[9%]"}`}
            style={{ fontSize: `${titleScale(course.title, square) * 100}cqw` }}
          >
            {course.title}
          </div>
          {course.picture ? <CoverPicture picture={course.picture}>{pattern}</CoverPicture> : pattern}
        </div>
      </div>
    </div>
  );
}

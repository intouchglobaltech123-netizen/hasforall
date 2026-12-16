import Image from "next/image";
import type { TopicId } from "@/models/topic.model";

/** Subjects that also have a picture twice as wide as it is tall. */
export const wideTopics: TopicId[] = ["year", "work"];

/** The rendered picture for a subject. Fills its parent. */
export function TopicPicture({ id, sizes, wide = false, className = "" }: { id: TopicId; sizes: string; wide?: boolean; className?: string }) {
  return <Image src={`/topics/${id}${wide ? "-wide" : ""}.webp`} alt="" fill sizes={sizes} className={`object-cover ${className}`} />;
}

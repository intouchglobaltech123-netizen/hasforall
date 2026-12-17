import Image from "next/image";
import type { TopicId } from "@/models/topic.model";

/** The rendered picture for a subject. Fills its parent. */
export function TopicPicture({ id, sizes, className = "" }: { id: TopicId; sizes: string; className?: string }) {
  return <Image src={`/topics/${id}.webp`} alt="" fill sizes={sizes} className={`object-cover ${className}`} />;
}

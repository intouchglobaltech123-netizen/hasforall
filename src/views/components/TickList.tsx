import { Icon } from "./Icon";

/** A list with a small tick before each item. */
export function TickList({ items, dark = false, className = "" }: { items: string[]; dark?: boolean; className?: string }) {
  return (
    <ul className={`grid gap-y-3 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-snug">
          <span className={`grid size-6 shrink-0 place-items-center rounded-full ${dark ? "bg-white/15 text-sun" : "bg-white text-blue"}`}>
            <Icon name="check" className="size-3.5" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

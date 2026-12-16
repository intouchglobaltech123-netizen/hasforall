import { formatPrice } from "@/lib/format";

export function Price({ price, originalPrice, className = "" }: { price: number; originalPrice?: number | null; className?: string }) {
  return (
    <span className={className}>
      <span className="font-semibold">{formatPrice(price)}</span>
      {originalPrice ? (
        <>
          {" "}
          <span className="sr-only">Original price </span>
          <s className="text-[0.85em] opacity-75">{formatPrice(originalPrice)}</s>
        </>
      ) : null}
    </span>
  );
}

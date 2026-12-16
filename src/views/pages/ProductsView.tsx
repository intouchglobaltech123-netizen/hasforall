import type { Product } from "@/models/product.model";
import { ButtonLink } from "@/views/components/Button";
import { Headline } from "@/views/components/Headline";
import { PictureHero } from "@/views/components/PictureHero";

export function ProductsView({ products }: { products: Product[] }) {
  return (
    <>
      <PictureHero title="A little spark for every day" picture="products">
        <p>A book, a planner and a deck of cards to keep going between courses.</p>
      </PictureHero>
      <ul className="shell py-16 md:py-24">
        {products.map((product) => (
          <li key={product.name} className="grid gap-x-16 gap-y-5 border-t border-line py-10 first:border-t-0 lg:grid-cols-[1.1fr_1fr] lg:py-14">
            <div>
              <p className="text-ink-soft">{product.kind}</p>
              <Headline size="item" className="mt-1">
                {product.name}
              </Headline>
              <p className="mt-4 max-w-[44ch] text-xl text-ink-soft">{product.summary}</p>
              <ButtonLink href={product.buyUrl} className="mt-6">
                {product.buyLabel}
              </ButtonLink>
            </div>
            <ul className="self-end text-xl">
              {product.points.map((point) => (
                <li key={point} className="border-t border-line py-3 first:border-t-0">
                  {point}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </>
  );
}

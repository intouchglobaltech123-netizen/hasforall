import type { Metadata } from "next";
import { PageController } from "@/controllers/page.controller";
import { ProductsView } from "@/views/pages/ProductsView";

export const metadata: Metadata = {
  title: "Products",
  description: "The Daily Spark book, the Weekly Spark Planner and the Empowerment Cards Deck.",
};

export default function Page() {
  return <ProductsView products={PageController.products()} />;
}

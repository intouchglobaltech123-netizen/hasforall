export type Product = {
  name: string;
  kind: string;
  summary: string;
  points: string[];
  buyUrl: string;
  buyLabel: string;
};

const products: Product[] = [
  {
    name: "Daily Spark",
    kind: "Book",
    summary: "A short message for every day, about yourself, your relationships or your business.",
    points: ["Messages to start the day", "Quotes", "Affirmations"],
    buyUrl: "https://amzn.in/d/exvjAiP",
    buyLabel: "Buy on Amazon",
  },
  {
    name: "Weekly Spark Planner",
    kind: "Planner",
    summary: "Plan the week ahead, and finish it by celebrating what you did.",
    points: ["Goals and tasks for the week", "A tracker for up to five habits", "Shopping list", "Networking follow-ups"],
    buyUrl: "https://wa.link/7vnf5p",
    buyLabel: "Order on WhatsApp",
  },
  {
    name: "Empowerment Cards Deck",
    kind: "Cards by Dr. Poorani",
    summary: "Shuffle, ask your question and draw a card for guidance and confidence.",
    points: ["For a question or a situation", "One card is your answer"],
    buyUrl: "https://wa.link/7vnf5p",
    buyLabel: "Order on WhatsApp",
  },
];

export const ProductModel = { all: () => products };

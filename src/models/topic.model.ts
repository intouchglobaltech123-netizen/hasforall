/**
 * Topics group the catalogue by what a learner wants to work on.
 * The academy's own category (which puts most courses under "Recorded courses")
 * is kept on every course as `category`.
 */
export type TopicId =
  | "year"
  | "energy"
  | "mind"
  | "habits"
  | "soul"
  | "work"
  | "teach"
  | "family";

export type Topic = {
  id: TopicId;
  name: string;
  summary: string;
  /** Colour of the topic's book covers. */
  cover: string;
  /** Text colour that is readable on the cover. */
  onCover: string;
  /** The two colours of the cover pattern. */
  accents: [string, string];
};

const topics: Topic[] = [
  {
    id: "year",
    name: "365-day programmes",
    summary: "A short lesson for every day or week of the year.",
    cover: "#1F55F0",
    onCover: "#FFFFFF",
    accents: ["#FFC247", "#9DB8FF"],
  },
  {
    id: "mind",
    name: "Mind and emotions",
    summary: "Anger, stress, limiting beliefs and everyday wellbeing.",
    cover: "#FF6B4A",
    onCover: "#0B1020",
    accents: ["#FFFFFF", "#A82E12"],
  },
  {
    id: "habits",
    name: "Habits and challenges",
    summary: "Twenty-one day challenges, goals and time management.",
    cover: "#FFB020",
    onCover: "#0B1020",
    accents: ["#FFFFFF", "#B35C00"],
  },
  {
    id: "energy",
    name: "Meditation and energy",
    summary: "Guided meditations, chakras and moon rituals.",
    cover: "#0F8B8D",
    onCover: "#FFFFFF",
    accents: ["#FFC247", "#8FD8D4"],
  },
  {
    id: "soul",
    name: "Soul and healing",
    summary: "Soul therapy sets, soul coaching and deeper inner work.",
    cover: "#6E56F8",
    onCover: "#FFFFFF",
    accents: ["#FFC247", "#C3B8FF"],
  },
  {
    id: "work",
    name: "Work and communication",
    summary: "Leadership, sales, branding and speaking with confidence.",
    cover: "#16213F",
    onCover: "#FFFFFF",
    accents: ["#FF6B4A", "#7F97D6"],
  },
  {
    id: "teach",
    name: "Become a trainer or coach",
    summary: "Certification and tools for people who want to teach.",
    cover: "#E9EDF5",
    onCover: "#0B1020",
    accents: ["#1F55F0", "#FF6B4A"],
  },
  {
    id: "family",
    name: "Women, family and children",
    summary: "Parenting, phonics and the Women Empower Women series.",
    cover: "#15976F",
    onCover: "#FFFFFF",
    accents: ["#FFC247", "#9FE0C6"],
  },
];

export const TopicModel = {
  all: () => topics,
  find: (id: TopicId) => topics.find((topic) => topic.id === id)!,
  isTopicId: (value: string): value is TopicId =>
    topics.some((topic) => topic.id === value),
};

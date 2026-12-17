/** Programmes run in person or online, by who they are for. */
export type ProgrammeGroup = { id: string; title: string; summary: string; programmes: string[] };

const programmeGroups: ProgrammeGroup[] = [
  {
    id: "companies",
    title: "Companies",
    summary: "For employees, teams and leaders.",
    programmes: [
      "Employee Wellness",
      "Leadership Development",
      "Sales Boosting Bootcamp",
      "Communication Breakthrough",
      "Women Empowerment",
      "CSR programmes for schools and colleges",
      "Online programmes",
    ],
  },
  {
    id: "colleges",
    title: "College students",
    summary: "For life after the degree.",
    programmes: ["Employability Skills Training", "Communication Breakthrough", "Life Skills Training", "Life Coach"],
  },
  {
    id: "schools",
    title: "Schools, teachers and parents",
    summary: "For children and the adults around them.",
    programmes: ["Secrets of Success", "Life Coaching", "Teachers to Transformers", "Train the Trainer", "Soulful Parenting"],
  },
  {
    id: "academy",
    title: "Happiness and Success Academy",
    summary: "The academy's own path, from basic to lifelong.",
    programmes: [
      "Ignite Your Life (basic)",
      "Happiness and Success Mastery (advanced)",
      "HAS Forever Life Coaching",
      "Free programmes for rural students",
    ],
  },
];

export type Session = { title: string; summary: string; points: string[]; bookUrl: string };

const whatsapp = "https://wa.link/kqwfkf";

const sessions: Session[] = [
  {
    title: "Clarity session",
    summary: "One to one, in three steps: name the challenge, do the core work, and leave with what to do next.",
    points: [
      "Your life goals and what success means to you",
      "Setting priorities and spotting distractions",
      "Aura scanning and chakra strengthening",
      "Tips and tools to use afterwards",
    ],
    bookUrl: whatsapp,
  },
  {
    title: "Healing session",
    summary:
      "Five methods in one session. The academy suggests it for emotional stress, physical ailments, life transitions or feeling disconnected.",
    points: ["Accessing body consciousness", "NLP", "Soul therapy", "Pranic healing", "Chakra healing"],
    bookUrl: whatsapp,
  },
  {
    title: "Tarot card reading",
    summary: "Guidance on a personal question. The academy helps you find a good reader.",
    points: ["Love", "Money and career", "Goals and life path"],
    bookUrl: whatsapp,
  },
];

export const ServiceModel = {
  programmeGroups: () => programmeGroups,
  findGroup: (id: string) => programmeGroups.find((group) => group.id === id),
  sessions: () => sessions,
};

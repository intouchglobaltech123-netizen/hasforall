import { CourseModel } from "./course.model";

type InstructorRecord = {
  name: string;
  role: string;
  bio: string;
  profileUrl: string;
  /** Photo on the live site. */
  photo: string;
};

export type Instructor = InstructorRecord & { courseCount: number };

const profile = (id: number) => `https://www.hasforall.com/home/instructor_page/${id}`;

const photo = (file: string) =>
  `https://www.hasforall.com/uploads/user_image/optimized/${file}.jpg`;

const records: InstructorRecord[] = [
  {
    name: "Dr. Poorani",
    role: "Founder of Happiness and Success Academy",
    bio: "Dr. Poorani offers training, coaching, consulting and counselling to companies, leadership teams, colleges, schools and anyone over 15. Her programmes cover wellness, leadership, sales, communication, women's empowerment, employability and parenting, and some are free for rural students. Learners rate her 5 out of 5, from one review.",
    profileUrl: profile(10),
    photo: photo("88b84214659bef82f0cb526d1f8b1f48"),
  },
  {
    name: "Dr. Josephine Philip",
    role: "Transformation coach",
    bio: "Dr. Josephine spent six years as a senior student welfare officer at Sri Balaji Vidyapeeth University. She holds MSc degrees in Applied Psychology and in Yoga Therapy, is an NLP master practitioner and hypnotist, and is a Lions Clubs district chairperson.",
    profileUrl: profile(59),
    photo: photo("d01840cd093b42f9a4ffd5eeb37024db"),
  },
  {
    name: "Ramya J",
    role: "Soul healing coach",
    bio: "Ramya combines soul therapy, mindfulness and transformational coaching to help people release emotional blocks and limiting beliefs.",
    profileUrl: profile(61),
    photo: photo("9a773548d262d6289c3d396777206bf3"),
  },
  {
    name: "Shreya Kamdar",
    role: "Spark coach",
    bio: "Shreya has over ten years in people and leadership roles, in companies and non-profits. She teaches communicative leadership, storytelling, emotional intelligence and life skills.",
    profileUrl: profile(62),
    photo: photo("d31239131037a6d5f29e900712e7da8e"),
  },
  {
    name: "Angayarkanni S",
    role: "Career strategy coach",
    bio: "Angayarkanni has about 15 years in industry and five in training. A qualified Company Secretary with an MBA, she mentors people on careers and leadership and advises start-ups.",
    profileUrl: profile(84),
    photo: photo("d3eca9013993aa9b799b61470b7bc920"),
  },
];

/** Courses taught by a coach but listed under the academy's own account. */
const taughtCourses: Record<string, number[]> = {
  "Dr. Josephine Philip": [119, 51, 156],
  "Ramya J": [125],
  "Shreya Kamdar": [82, 120, 152],
  "Angayarkanni S": [139, 157],
};

export const InstructorModel = {
  all: (): Instructor[] =>
    records.map((record) => ({
      ...record,
      courseCount:
        taughtCourses[record.name]?.length ?? CourseModel.countByInstructor(record.name),
    })),
  find: (name: string) => records.find((record) => record.name === name),
  courses: (name: string) => CourseModel.findMany(taughtCourses[name] ?? []),
};

export type Faq = { question: string; answer: string };

const faqs: Faq[] = [
  {
    question: "What is HASforall?",
    answer:
      "An online learning platform where instructors build and run courses, and learners study at any time. It is run by Happiness and Success Academy in Puducherry.",
  },
  {
    question: "How long can I use a course?",
    answer:
      "Single courses come with lifetime access. Bundles have their own access period, shown on the bundles page.",
  },
  {
    question: "When does my course open?",
    answer: "As soon as your payment succeeds. Payments are handled by Razorpay.",
  },
  {
    question: "Can I get a refund?",
    answer:
      "Not for a digital course once access has been given. If you cannot open your course, report it within 48 hours.",
  },
  {
    question: "What will I find inside a course?",
    answer:
      "The platform supports video and document lessons, progress tracking, quizzes, assignments, certificates, forums and messaging. What each course uses is up to its instructor.",
  },
  {
    question: "What does the platform give instructors?",
    answer:
      "Tools to design and structure a course, upload videos, documents and interactive material, follow each learner's progress, run quizzes and assignments, issue certificates, and see reports on how learners are doing.",
  },
  {
    question: "Do you offer one-to-one sessions?",
    answer: "Yes: clarity sessions, healing sessions and tarot card readings. See the services page to book one.",
  },
  {
    question: "Do you run programmes for companies, colleges and schools?",
    answer: "Yes. The services page lists them, and you can ask for a programme from the contact page.",
  },
  {
    question: "Are there courses in Tamil?",
    answer:
      "Yes. Courses named as Tamil are marked on their page, and you can filter the catalogue by language.",
  },
  {
    question: "Can I teach on HASforall?",
    answer: "Yes. Sign up as an instructor to teach and earn on the platform.",
  },
];

export const FaqModel = { all: () => faqs };

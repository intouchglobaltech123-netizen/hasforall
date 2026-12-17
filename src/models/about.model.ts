/**
 * The academy's story, shortened from drpoorani.com (read on 17 December 2026).
 * Keep to what is written there; the more personal parts of the founder's story are left out on purpose.
 */
const story = [
  { when: "Before", title: "A career in HR", text: "Dr. Poorani held an MBA and worked as an HR executive in a well-known company." },
  { when: "Then", title: "A turning point", text: "Life became very hard. She left her job and started again, with a newborn to raise alone." },
  { when: "Step by step", title: "Learning to be happy", text: "She studied people who live well, finished a PhD, and trained as a coach and a healer." },
  { when: "December 2018", title: "The academy opens", text: "She founded HAS Academy so that others could learn what had changed her own life." },
];

const signs = [
  "You often feel irritated or angry, with yourself or with others.",
  "You want to be happy and successful, but are not sure where to start.",
  "You have thought about personal growth, but have not begun.",
  "You feel unsure about your career or a relationship.",
  "You are ready to put in some time to work it out.",
];

const reasons = [
  { title: "The whole person", text: "Confidence, emotions and communication, not only your career." },
  { title: "Learning by doing", text: "Activities, games, role plays and case studies in every training." },
  { title: "Certificates", text: "International certification in NLP, training and life coaching." },
  { title: "Good company", text: "A community of people who are working on the same things." },
  { title: "For everyone", text: "Students, working people, parents, and anyone looking inward." },
  { title: "Your own pace", text: "Join in person, or learn online whenever it suits you." },
];

export const AboutModel = { founded: "2018", story: () => story, signs: () => signs, reasons: () => reasons };

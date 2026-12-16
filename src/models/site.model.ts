/** Vercel fills this in by itself, so the site knows its own address without any set-up. */
const vercelAddress = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Facts about the academy that appear on more than one page. */
export const site = {
  name: "HASforall",
  academy: "Happiness and Success Academy",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? (vercelAddress ? `https://${vercelAddress}` : "http://localhost:3000"),
  description:
    "Online courses in life coaching, soul enrichment and personality development from Happiness and Success Academy, Puducherry.",
  phone: "+91 96009 27699",
  phoneHref: "tel:+919600927699",
  email: "hasacademy1to1@gmail.com",
  address: [
    "#179 Calve Subraya Chetty Street (Vysial Street)",
    "Opposite Jothi eye care centre",
    "Heritage Town, Puducherry 605001",
  ],
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=179%20Calve%20Subraya%20Chetty%20Street%20Puducherry%20605001",
  hours: "10:00 am to 6:00 pm",
  facebook: "https://www.facebook.com/HASAcademy1to1/",
  linkedin: "https://www.linkedin.com/in/hasacademy/",
  login: "https://www.hasforall.com/login",
  signUp: "https://www.hasforall.com/sign_up",
  teach: "https://www.hasforall.com/sign_up?instructor=yes",
  products: "https://www.drpoorani.com/our",
  services: "https://www.drpoorani.com/copy-of-life-coaching-services",
  gallery: "https://www.drpoorani.com/magic-moments",
} as const;

/** Figures the academy publishes on its home page. */
export const academyFigures = [
  ["1,000+", "live trainings"],
  ["1 lakh+", "happy clients"],
  ["100+", "opportunities"],
] as const;

const galleryImage = (file: string) =>
  `https://www.hasforall.com/assets/frontend/default-new/image/gallery/${file}.png`;
/** Photos on the live site. */
export const galleryPhotos = ["abhas1", "bhas2", "bhas3", "bhas4", "bhas5", "bhas6"].map(galleryImage);

export const trainingMethods = [
  "Group and individual activities",
  "Games and role plays",
  "Whole brain techniques",
  "Case studies",
  "Adult learning principles",
  "Introspection",
];

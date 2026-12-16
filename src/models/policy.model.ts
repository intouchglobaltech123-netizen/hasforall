export type Policy = {
  slug: "refunds" | "terms" | "privacy";
  title: string;
  sections: { heading: string; body: string }[];
  /** Full wording on the live site. */
  sourceUrl: string;
};

const policies: Policy[] = [
  {
    slug: "refunds",
    title: "Refund policy",
    sourceUrl: "https://www.hasforall.com/home/refund_policy",
    sections: [
      {
        heading: "Digital courses",
        body: "There is no refund once access has been given. Report technical access problems within 48 hours.",
      },
      {
        heading: "Physical products",
        body: "You can get a refund within 7 days if the product is defective or wrong and you return it in its original condition.",
      },
      {
        heading: "Cancellation",
        body: "Placed orders cannot be cancelled. Subscriptions can be cancelled before they renew.",
      },
      { heading: "How to ask", body: "Email the academy with your proof of purchase." },
    ],
  },
  {
    slug: "terms",
    title: "Terms and conditions",
    sourceUrl: "https://www.hasforall.com/home/terms_and_condition",
    sections: [
      {
        heading: "General",
        body: "Sales are final unless stated otherwise. Content may not be used without authorisation.",
      },
      {
        heading: "Users",
        body: "You must register with accurate details, use the site lawfully and not resell content.",
      },
      {
        heading: "Payment",
        body: "Payments are handled by Razorpay. Prices can change without notice, and offers carry their own terms.",
      },
      {
        heading: "Access and refunds",
        body: "Courses open after payment succeeds. Refunds are given only under the refund policy.",
      },
      {
        heading: "Liability",
        body: "The academy does not promise specific results and is not responsible for technical faults outside its control.",
      },
    ],
  },
  {
    slug: "privacy",
    title: "Privacy policy",
    sourceUrl: "https://www.hasforall.com/home/privacy_policy",
    sections: [
      {
        heading: "Data collected",
        body: "Your name, email, phone and similar details, plus cookies and usage data. Card details are not stored.",
      },
      {
        heading: "How it is used",
        body: "To process orders, improve the site, send promotional email (you can opt out) and meet legal duties.",
      },
      {
        heading: "Sharing",
        body: "Your data is not sold or traded. It is shared with Razorpay, service providers, and authorities where the law requires.",
      },
      {
        heading: "Security",
        body: "The academy takes measures to protect your data. Payments go through Razorpay.",
      },
      {
        heading: "Your rights",
        body: "You can ask for your data to be changed or deleted, and opt out of marketing.",
      },
      { heading: "Contact", body: "Send questions or concerns to hasacademy1to1@gmail.com." },
    ],
  },
];

export const PolicyModel = {
  all: () => policies,
  find: (slug: string) => policies.find((policy) => policy.slug === slug),
};

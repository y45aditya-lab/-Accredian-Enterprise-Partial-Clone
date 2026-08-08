export interface Audience {
  number: string;
  title: string;
  description: string;
}

export const audiences: Audience[] = [
  {
    number: "01",
    title: "Tech Professionals",
    description:
      "Enhance technical expertise, embrace emerging technologies, and drive innovation within your organization.",
  },
  {
    number: "02",
    title: "Non-Tech Professionals",
    description:
      "Build digital capabilities and collaborate more effectively in technology-driven business environments.",
  },
  {
    number: "03",
    title: "Emerging Professionals",
    description:
      "Develop practical skills and business knowledge to accelerate your professional growth.",
  },
  {
    number: "04",
    title: "Senior Professionals",
    description:
      "Strengthen leadership capabilities and make more effective strategic decisions.",
  },
];
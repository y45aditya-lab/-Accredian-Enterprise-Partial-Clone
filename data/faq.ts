export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQCategory {
  title: string;
  items: FAQItem[];
}

export const faqCategories: FAQCategory[] = [
  {
    title: "About the Course",
    items: [
      {
        question:
          "What types of corporate training programs does Accredian offer?",
        answer:
          "Accredian offers customized learning programs designed around organizational requirements, professional roles, industries, topics, and capability levels.",
      },
      {
        question: "What domain specializations are available?",
        answer:
          "Programs cover areas including Product & Innovation, Gen-AI, Leadership, Technology & Data, Operations, Digital Enterprise, and Fintech.",
      },
      {
        question: "Can programs be customized for our organization?",
        answer:
          "Yes. Learning programs can be aligned with your organization's business objectives, workforce requirements, skill gaps, and professional levels.",
      },
    ],
  },
  {
    title: "About the Delivery",
    items: [
      {
        question: "How are enterprise training programs delivered?",
        answer:
          "Programs can be delivered through flexible learning formats based on the organization's requirements, workforce, schedule, and learning objectives.",
      },
      {
        question: "How does the CAT Framework work?",
        answer:
          "The CAT Framework follows three stages: Skill Gap Analysis, Customized Training Plan, and Flexible Program Delivery.",
      },
      {
        question: "Can training be delivered to different professional levels?",
        answer:
          "Yes. Programs can be structured according to the experience and capability levels of the participating professionals.",
      },
    ],
  },
  {
    title: "Miscellaneous",
    items: [
      {
        question: "Who can participate in the programs?",
        answer:
          "Programs can support technology professionals, non-technology professionals, emerging professionals, and senior professionals.",
      },
      {
        question: "How can I enquire about an enterprise program?",
        answer:
          "Use the Enquire Now form to submit your organization's requirements and contact details.",
      },
      {
        question: "How can I speak with an advisor?",
        answer:
          "Submit the enquiry form and provide your requirements. The enterprise team can then follow up regarding your learning needs.",
      },
    ],
  },
];
export interface CourseSegment {
  number: string;
  title: string;
  description: string;
}

export const courseSegments: CourseSegment[] = [
  {
    number: "01",
    title: "Program Specific",
    description:
      "Learning programs tailored to specific business capabilities, roles, and organizational development goals.",
  },
  {
    number: "02",
    title: "Industry Specific",
    description:
      "Industry-focused learning designed around the challenges, opportunities, and requirements of specific sectors.",
  },
  {
    number: "03",
    title: "Topic Specific",
    description:
      "Focused learning experiences covering targeted skills, technologies, and business topics.",
  },
  {
    number: "04",
    title: "Level Specific",
    description:
      "Programs structured according to professional experience and the capability level of your workforce.",
  },
];
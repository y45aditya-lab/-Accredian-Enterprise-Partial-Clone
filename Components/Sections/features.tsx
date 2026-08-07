import {
  FaChalkboardTeacher,
  FaCertificate,
  FaChartLine,
  FaUsers,
} from "react-icons/fa";

import Container from "@/Components/UI/Container";
import SectionHeading from "@/Components/UI/SectionHeading";
import Card from "@/Components/UI/Card";

const features = [
  {
    title: "Expert Mentors",
    description:
      "Learn from experienced industry professionals with real-world expertise.",
    icon: <FaChalkboardTeacher className="text-4xl text-blue-600" />,
  },
  {
    title: "Certification",
    description:
      "Earn industry-recognized certifications after completing your learning journey.",
    icon: <FaCertificate className="text-4xl text-blue-600" />,
  },
  {
    title: "Business Growth",
    description:
      "Improve employee productivity with structured learning programs.",
    icon: <FaChartLine className="text-4xl text-blue-600" />,
  },
  {
    title: "Team Learning",
    description:
      "Train your complete workforce with collaborative learning experiences.",
    icon: <FaUsers className="text-4xl text-blue-600" />,
  },
];

export default function Features() {
  return (
    <section className="bg-gray-50 py-20">
      <Container>
        <SectionHeading
          title="Enterprise Features"
          subtitle="Everything your organization needs to build a future-ready workforce."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="text-center transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="mb-6 flex justify-center">
                {feature.icon}
              </div>

              <h3 className="mb-4 text-xl font-bold">
                {feature.title}
              </h3>

              <p className="text-gray-600">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
import Container from "@/Components/UI/Container";

const partnershipTypes = [
  {
    title: "Global Organizations",
    description:
      "Learning solutions designed for organizations operating across diverse teams and markets.",
  },
  {
    title: "Technology Leaders",
    description:
      "Capability-building programs focused on technology, data, AI, and digital transformation.",
  },
  {
    title: "Business Enterprises",
    description:
      "Customized workforce development aligned with business priorities and organizational goals.",
  },
  {
    title: "Industry Specialists",
    description:
      "Domain-focused learning designed around specific industry requirements and challenges.",
  },
];

export default function Partnerships() {
  return (
    <section className="border-y border-gray-100 bg-gray-50 py-20 sm:py-24">
      <Container>
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
            Our Proven Partnerships
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight text-gray-950 sm:text-5xl">
            Successful Collaborations With the Industry&apos;s Best
          </h2>

          <p className="mt-5 text-lg leading-8 text-gray-600">
            We work with organizations to create learning experiences that
            connect professional development with business impact.
          </p>
        </div>

        {/* Partnership visual */}
        <div className="mt-14 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {partnershipTypes.map((item, index) => (
              <article
                key={item.title}
                className="group rounded-2xl border border-gray-100 bg-gray-50 p-6 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <h3 className="mt-6 text-lg font-bold text-gray-950">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
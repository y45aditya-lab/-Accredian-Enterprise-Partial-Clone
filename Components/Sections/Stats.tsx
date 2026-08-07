import Container from "@/Components/UI/Container";

const stats = [
  {
    number: "500+",
    title: "Enterprise Clients",
  },
  {
    number: "150K+",
    title: "Professionals Trained",
  },
  {
    number: "98%",
    title: "Client Satisfaction",
  },
  {
    number: "200+",
    title: "Learning Programs",
  },
];

export default function Stats() {
  return (
    <section className="bg-blue-600 py-20">
      <Container>
        <div className="grid gap-8 text-center md:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl bg-white p-8 shadow-lg"
            >
              <h2 className="text-5xl font-bold text-blue-600">
                {item.number}
              </h2>

              <p className="mt-4 text-gray-600">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
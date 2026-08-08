import Container from "@/Components/UI/Container";
import { edgeItems } from "@/data/edge";

export default function AccredianEdge() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          
          {/* Heading */}
          <div className="max-w-3xl">
  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
    The Accredian Edge
  </p>

  <h2 className="mt-4 text-4xl font-bold tracking-tight text-gray-950 sm:text-5xl">
    Key Aspects of Our Strategic Training
  </h2>
</div>

          {/* Cards */}
          <div className="grid gap-5 sm:grid-cols-2">
            {edgeItems.map((item, index) => (
              <article
                key={item.title}
                className="group rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-600">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <h3 className="mt-6 text-xl font-bold text-gray-950">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {item.description}
                </p>

                <div className="mt-6 h-1 w-10 rounded-full bg-blue-600 transition-all duration-300 group-hover:w-16" />
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
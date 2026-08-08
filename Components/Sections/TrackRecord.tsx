import Container from "@/Components/UI/Container";
import { trackRecord } from "@/data/trackRecord";

export default function TrackRecord() {
  return (
    <section className="border-y border-gray-100 bg-gray-50 py-20 sm:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
            Our Track Record
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight text-gray-950 sm:text-5xl">
            The Numbers Behind Our Success
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {trackRecord.map((item) => (
            <article
              key={item.value}
              className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <p className="text-5xl font-bold tracking-tight text-blue-600 sm:text-6xl">
                {item.value}
              </p>

              <p className="mx-auto mt-5 max-w-xs text-sm leading-7 text-gray-600">
                {item.label}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
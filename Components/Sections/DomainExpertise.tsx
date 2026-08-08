import Container from "@/Components/UI/Container";
import { domains } from "@/data/domains";

export default function DomainExpertise() {
  return (
    <section id="expertise" className="scroll-mt-20 bg-gray-50 py-20 sm:py-24">
      <Container>
        {/* Section heading */}
       <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
  Our Domain Expertise
</p>

<h2 className="mt-4 text-4xl font-bold tracking-tight text-gray-950 sm:text-5xl">
  Specialized Programs Designed to Fuel Innovation
</h2>
        {/* Domain cards */}
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {domains.map((domain) => (
            <article
              key={domain.title}
              className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
            >
              {/* Number */}
              <span className="text-sm font-bold text-blue-600">
                {domain.number}
              </span>

              {/* Title */}
              <h3 className="mt-6 text-xl font-bold text-gray-950">
                {domain.title}
              </h3>

              {/* Description */}
              <p className="mt-3 leading-7 text-gray-600">
                {domain.description}
              </p>

              {/* Bottom indicator */}
              <div className="mt-7 h-1 w-8 rounded-full bg-blue-600 transition-all duration-300 group-hover:w-16" />
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
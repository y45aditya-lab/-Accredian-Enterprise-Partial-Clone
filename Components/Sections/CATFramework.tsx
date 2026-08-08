import Container from "@/Components/UI/Container";
import { catSteps } from "@/data/CATFramework";

export default function CATFramework() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        {/* Heading */}
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
  The CAT Framework
</p>

<h2 className="mt-4 text-4xl font-bold tracking-tight text-gray-950 sm:text-5xl">
  Our Proven Approach to Learning Excellence
</h2>

<p className="mt-5 text-lg leading-8 text-gray-600">
  A Structured Three-Step Approach to Skill Development
</p>

        {/* Steps */}
        <div className="relative mt-16">
          {/* Connecting line - desktop */}
          <div className="absolute left-[16.66%] right-[16.66%] top-7 hidden h-px bg-blue-200 md:block" />

          <div className="grid gap-10 md:grid-cols-3">
            {catSteps.map((step) => (
              <article
                key={step.number}
                className="relative text-center"
              >
                {/* Number */}
                <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white shadow-lg shadow-blue-600/20">
                  {step.number}
                </div>

                <h3 className="mt-7 text-xl font-bold text-gray-950">
                  {step.title}
                </h3>

                <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-gray-600">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 rounded-2xl bg-blue-50 p-8 text-center sm:p-10">
          <h3 className="text-2xl font-bold text-gray-950">
            Ready to build the right skills?
          </h3>

          <p className="mx-auto mt-3 max-w-2xl text-gray-600">
            Start with a structured assessment of your organization's learning
            requirements.
          </p>
        </div>
      </Container>
    </section>
  );
}
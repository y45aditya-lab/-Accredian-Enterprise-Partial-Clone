import Container from "@/Components/UI/Container";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  return (
    <section id="testimonials"
  className="scroll-mt-20 bg-white py-20 sm:py-24">
      <Container>
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
            Testimonials from Our Partners
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight text-gray-950 sm:text-5xl">
            What Our Clients Are Saying
          </h2>

          <p className="mt-5 text-lg leading-8 text-gray-600">
            Hear directly from organizations that have worked with Accredian
            to develop their teams.
          </p>
        </div>

        {/* Testimonials */}
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.company}
              className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-gray-50 p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl"
            >
              {/* Quote */}
              <div className="text-5xl font-serif leading-none text-blue-200">
                "
              </div>

              <blockquote className="mt-4 flex-1 text-base leading-8 text-gray-600">
                {testimonial.quote}
              </blockquote>

              {/* Company */}
              <div className="mt-8 border-t border-gray-200 pt-5">
                <p className="font-bold text-gray-950">
                  {testimonial.company}
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  Enterprise Partner
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
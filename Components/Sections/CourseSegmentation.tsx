import Container from "@/Components/UI/Container";
import { courseSegments } from "@/data/courseSegmentation";

export default function CourseSegmentation() {
  return (
    <section  id="programs"
  className="scroll-mt-20 bg-white py-20 sm:py-24">
      <Container>
        {/* Heading */}
       <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
  Tailored Course Segmentation
</p>

<h2 className="mt-4 text-4xl font-bold tracking-tight text-gray-950 sm:text-5xl">
  Explore Custom-fit Courses Designed to Address Every Professional Focus
</h2>

        {/* Segments */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {courseSegments.map((segment) => (
            <article
              key={segment.title}
              className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white">
                {segment.number}
              </div>

              <h3 className="mt-7 text-xl font-bold text-gray-950">
                {segment.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                {segment.description}
              </p>

              <div className="mt-7 flex items-center gap-2 text-sm font-semibold text-blue-600">
                <span>Explore</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
import Container from "@/Components/UI/Container";
import { audiences } from "@/data/audience";

export default function WhoShouldJoin() {
  return (
    <section className="bg-slate-950 py-20 text-white sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          
          {/* Left */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
              Who Should Join?
            </p>

            <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Strategic Skill Enhancement
            </h2>

            <p className="mt-6 max-w-lg text-lg leading-8 text-slate-300">
              Our learning solutions are designed for professionals at
              different stages of their careers and across different
              organizational functions.
            </p>
          </div>

          {/* Right */}
          <div className="grid gap-4 sm:grid-cols-2">
            {audiences.map((audience) => (
              <article
                key={audience.title}
                className="group rounded-2xl border border-slate-800 bg-slate-900 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:bg-slate-800"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-blue-400">
                    {audience.number}
                  </span>

                  <span className="text-xl text-slate-600 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-blue-400">
                    →
                  </span>
                </div>

                <h3 className="mt-8 text-xl font-bold">
                  {audience.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {audience.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
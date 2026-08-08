import Container from "@/Components/UI/Container";

const highlights = [
  "Tailored Solutions",
  "Industry Insights",
  "Expert Guidance",
  "Measurable Impact",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="scroll-mt-20 overflow-hidden bg-white"
    >
      <Container>
        <div className="grid min-h-170 items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          {/* Content */}
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              Enterprise Learning & Development
            </p>

            <h1 className="mt-5 text-5xl font-bold leading-[1.08] tracking-tight text-gray-950 sm:text-6xl">
              Next-Gen Expertise
              <span className="block text-blue-600">
                for Your Enterprise
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
              Cultivate high-performance teams through expert learning.
            </p>

            <a
              href="#contact"
              className="mt-8 inline-flex rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-700"
            >
              Enquire Now
            </a>

            <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {highlights.map((item) => (
                <div key={item}>
                  <div className="mb-3 h-1 w-8 rounded-full bg-blue-600" />

                  <p className="text-sm font-semibold leading-5 text-gray-800">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-slate-950 p-6 shadow-2xl sm:p-8">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-600/30 blur-2xl" />

              <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-indigo-600/30 blur-2xl" />

              <div className="relative flex h-full flex-col justify-between">
                {/* Top card */}
                <div className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-blue-200">
                      Enterprise Learning
                    </span>

                    <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs text-blue-200">
                      LIVE
                    </span>
                  </div>

                  <h2 className="mt-8 max-w-sm text-3xl font-bold leading-tight text-white sm:text-4xl">
                    Future-ready skills for modern teams.
                  </h2>
                </div>

                {/* Bottom dashboard */}
                <div className="rounded-2xl bg-white p-5 shadow-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-gray-500">
                        Learning Progress
                      </p>

                      <p className="mt-1 text-2xl font-bold text-gray-950">
                        82%
                      </p>
                    </div>

                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50">
                      <div className="h-7 w-7 rounded-full border-4 border-blue-600 border-t-transparent" />
                    </div>
                  </div>

                  <div className="mt-5 h-2 overflow-hidden rounded-full bg-gray-100">
                    <div className="h-full w-[82%] rounded-full bg-blue-600" />
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-3">
                    <div className="rounded-xl bg-gray-50 p-3">
                      <p className="text-lg font-bold text-gray-950">10K+</p>
                      <p className="text-xs text-gray-500">Learners</p>
                    </div>

                    <div className="rounded-xl bg-gray-50 p-3">
                      <p className="text-lg font-bold text-gray-950">200+</p>
                      <p className="text-xs text-gray-500">Sessions</p>
                    </div>

                    <div className="rounded-xl bg-gray-50 p-3">
                      <p className="text-lg font-bold text-gray-950">5K+</p>
                      <p className="text-xs text-gray-500">Active</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
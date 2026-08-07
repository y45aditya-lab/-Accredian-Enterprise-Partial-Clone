import Container from "@/Components/UI/Container";

const companies = [
  "Google",
  "Microsoft",
  "Amazon",
  "Flipkart",
  "Infosys",
  "TCS",
];

export default function Companies() {
  return (
    <section className="py-16 bg-white">
      <Container>
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Trusted by Leading Companies
          </h2>

          <p className="mt-4 text-gray-600">
            Organizations across industries choose Accredian for workforce
            upskilling.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
          {companies.map((company) => (
            <div
              key={company}
              className="flex h-24 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 shadow-sm transition hover:shadow-lg"
            >
              <span className="font-semibold text-gray-700">
                {company}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
import Button from "@/Components/UI/Button";
import Container from "@/Components/UI/Container";

export default function Hero() {
  return (
    <section className="bg-linear-to-r from-blue-50 to-white py-20">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left Content */}
          <div>
            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
              Enterprise Learning Solutions
            </span>

            <h1 className="mt-6 text-5xl font-bold leading-tight text-gray-900">
              Upskill Your Workforce with Industry-Ready Programs
            </h1>

            <p className="mt-6 text-lg leading-8 text-gray-600">
              Empower your teams with practical learning programs designed
              by industry experts to improve productivity and accelerate
              business growth.
            </p>

            <div className="mt-8 flex gap-4">
              <Button>Book a Demo</Button>
              <Button variant="secondary">
                Explore Programs
              </Button>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex justify-center">
            <div className="flex h-96 w-full items-center justify-center rounded-3xl bg-blue-100 shadow-xl">
              <span className="text-xl font-semibold text-blue-600">
                Hero Illustration
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
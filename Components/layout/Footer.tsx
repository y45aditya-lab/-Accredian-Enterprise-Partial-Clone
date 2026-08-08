"use client";

const footerLinks = {
  Solutions: [
    { label: "Enterprise Training", href: "#programs" },
    { label: "Leadership Development", href: "#expertise" },
    { label: "Technology & Data", href: "#expertise" },
    { label: "AI & Innovation", href: "#expertise" },
  ],
  Company: [
    { label: "About Us", href: "#home" },
    { label: "Our Expertise", href: "#expertise" },
    { label: "Success Stories", href: "#testimonials" },
    { label: "Contact Us", href: "#contact" },
  ],
  Resources: [
    { label: "FAQ", href: "#faq" },
    { label: "Programs", href: "#programs" },
    { label: "Insights", href: "#expertise" },
    { label: "Enquire Now", href: "#contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        {/* Main footer */}
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          {/* Brand */}
          <div className="max-w-md">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 font-bold">
                A
              </div>

              <span className="text-xl font-bold">
                Accredian Enterprise
              </span>
            </div>

            <p className="mt-6 leading-7 text-slate-400">
              Empowering organizations with industry-aligned learning
              solutions that build future-ready teams and create measurable
              business impact.
            </p>

            <button
              type="button"
              onClick={() => {
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="mt-7 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold transition hover:bg-blue-700"
            >
              Enquire Now
            </button>
          </div>

          {/* Links */}
          <div className="grid gap-10 sm:grid-cols-3">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h3 className="font-semibold">{category}</h3>

                <ul className="mt-5 space-y-3">
                  {links.map((link) => (
                    <li key={link.label}>
                     <a href={link.href}
                      className="text-sm text-slate-400 transition hover:text-white" >
                         {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="mt-14 grid gap-6 border-t border-slate-800 pt-8 text-sm text-slate-400 sm:grid-cols-3">
          <div>
            <p className="font-semibold text-white">Email</p>
            <a
              href="mailto:enterprise@accredian.com"
              className="mt-2 block hover:text-white"
            >
              enterprise@accredian.com
            </a>
          </div>

          <div>
            <p className="font-semibold text-white">Phone</p>
            <a
              href="tel:+918800000000"
              className="mt-2 block hover:text-white"
            >
              +91 88000 00000
            </a>
          </div>

          <div>
            <p className="font-semibold text-white">Location</p>
            <p className="mt-2">
              India
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 flex flex-col gap-4 border-t border-slate-800 pt-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Accredian Enterprise. All rights
            reserved.
          </p>

          <div className="flex gap-6">
            <a href="#" className="hover:text-white">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-white">
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
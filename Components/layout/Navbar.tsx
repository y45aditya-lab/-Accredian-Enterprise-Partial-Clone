"use client";

import Link from "next/link";
import Container from "@/Components/UI/Container";
import Button from "@/Components/UI/Button";

const navLinks = [
  { label: "Programs", href: "#" },
  { label: "Solutions", href: "#" },
  { label: "Resources", href: "#" },
  { label: "About", href: "#" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
      <Container>
        <div className="flex h-20 items-center justify-between">
          <Link
            href="/"
            className="text-2xl font-bold text-blue-600"
          >
            Accredian
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="font-medium text-gray-700 transition hover:text-blue-600"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Button>Book Demo</Button>
        </div>
      </Container>
    </header>
  );
}
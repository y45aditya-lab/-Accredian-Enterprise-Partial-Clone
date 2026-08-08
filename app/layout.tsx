import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Accredian Enterprise | Corporate Learning & Development",
  description:
    "Enterprise learning and development solutions designed to build future-ready teams and accelerate business growth.",
  keywords: [
    "enterprise learning",
    "corporate training",
    "professional development",
    "workforce development",
    "Accredian Enterprise",
  ],
  openGraph: {
    title: "Accredian Enterprise | Corporate Learning & Development",
    description:
      "Build future-ready teams with customized enterprise learning solutions.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
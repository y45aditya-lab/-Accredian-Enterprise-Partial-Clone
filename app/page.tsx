import Navbar from "@/Components/layout/Navbar";
import Hero from "@/Components/Sections/Hero";
import Companies from "@/Components/Sections/Companies";
import Features from "@/Components/Sections/features";
import Stats from "@/Components/Sections/Stats";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Companies />
      <Features />
      <Stats />
    </>
  );
}
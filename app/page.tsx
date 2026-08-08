import Navbar from "@/Components/layout/Navbar";
import Hero from "@/Components/Sections/Hero";
import TrackRecord from "@/Components/Sections/TrackRecord";
import Partnerships from "@/Components/Sections/Partnerships";
import AccredianEdge from "@/Components/Sections/AccredianEdge";
import DomainExpertise from "@/Components/Sections/DomainExpertise";
import CourseSegmentation from "@/Components/Sections/CourseSegmentation";
import WhoShouldJoin from "@/Components/Sections/WhoShouldJoin";
import CATFramework from "@/Components/Sections/CATFramework";
import FAQ from "@/Components/Sections/FAQ";
import Testimonials from "@/Components/Sections/Testimonials";
import Contact from "@/Components/Sections/Contact";
import Footer from "@/Components/layout/Footer";
export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <TrackRecord />
        <Partnerships />
        <AccredianEdge />
        <DomainExpertise />
        <CourseSegmentation />
        <WhoShouldJoin />
        <CATFramework />
        <FAQ />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
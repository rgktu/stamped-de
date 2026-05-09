import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import Partners from "@/components/sections/Partners";
import Problem from "@/components/sections/Problem";
import Solution from "@/components/sections/Solution";
import Features from "@/components/sections/Features";
import AppPreview from "@/components/sections/AppPreview";
import Restaurant from "@/components/sections/Restaurant";
import Customer from "@/components/sections/Customer";
import Testkunde from "@/components/sections/Testkunde";
import Testimonials from "@/components/sections/Testimonials";
import FinalCTA from "@/components/sections/FinalCTA";

export default function Startseite() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Partners />
        <Problem />
        <Solution />
        <Features />
        <AppPreview />
        <Restaurant />
        <Customer />
        <Testkunde />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}

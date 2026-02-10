import Image from "next/image";
import Header from "../components/header";
import Hero from "../components/hero";
import AboutUs from "../components/about-us";
import OurServices from "../components/our-services";
import OurWorks from "../components/our-works";
import HowItWorks from "@/components/how-it-works";
import FAQ from "@/components/FAQ";
import Contact from "@/components/contact";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="bg-[#f6f1eb] font-sans">
      <Header />
      <Hero />
      <AboutUs />
      <OurServices />
      <OurWorks />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}

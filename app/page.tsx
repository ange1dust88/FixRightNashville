import Image from "next/image";
import Header from "../components/header";
import Hero from "../components/hero";
import AboutUs from "../components/about-us";
import OurServices from "../components/our-services";
import OurWorks from "../components/our-works";
import HowItWorks from "@/components/how-it-works";
import Testimonails from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Contact from "@/components/contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="bg-zinc-50 font-sans">
      <Header />
      <Hero />
      <AboutUs />
      <OurServices />
      <OurWorks />
      <HowItWorks />
      <Testimonails />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}

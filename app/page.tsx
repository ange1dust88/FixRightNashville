import Image from "next/image";
import Header from "../components/header";
import Hero from "../components/hero";
import AboutUs from "../components/about-us";
import OurServices from "../components/our-services";
import OurWorks from "../components/our-works";

export default function Home() {
  return (
    <div className="bg-zinc-50 font-sans">
      <Header />
      <Hero />
      <AboutUs />
      <OurServices />
      <OurWorks />
    </div>
  );
}

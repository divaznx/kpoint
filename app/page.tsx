import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import OurValue from "@/components/OurValue";
import Services from "@/components/Services";
import WhyChoose from "@/components/WhyChoose";
import Reviews from "@/components/Reviews";
import HoursLocation from "@/components/HoursLocation";
import CtaBanner from "@/components/CtaBanner";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen font-inter bg-[#F5F5F5]">
      <Navbar />
      <Hero />
      <OurValue />
      <Services />
      <WhyChoose />
      <Reviews />
      <HoursLocation />
      <CtaBanner />
      <Contact />
      <Footer />
    </main>
  );
}

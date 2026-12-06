import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/ui/Marquee";
import { Story } from "@/components/home/Story";
import { Manifesto } from "@/components/home/Manifesto";
import { Signature } from "@/components/home/Signature";
import { MenuSection } from "@/components/home/MenuSection";
import { Experience } from "@/components/home/Experience";
import { Seasonal } from "@/components/home/Seasonal";
import { PrivateDining } from "@/components/home/PrivateDining";
import { Reservations } from "@/components/home/Reservations";
import { Testimonials } from "@/components/home/Testimonials";
import { Journal } from "@/components/home/Journal";
import { Visit } from "@/components/home/Visit";
import { MobileActionBar } from "@/components/layout/MobileActionBar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <Story />
        <Manifesto />
        <Signature />
        <MenuSection />
        <Experience />
        <Seasonal />
        <PrivateDining />
        <Reservations />
        <Testimonials />
        <Journal />
        <Visit />
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}

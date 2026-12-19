import BackToTop from "@/components/BackToTop";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Packages from "@/components/Packages";
import { PlanProvider } from "@/components/PlanContext";
import Spaces from "@/components/Spaces";
import Testimonials from "@/components/Testimonials";

/* Ana sayfa (Server Component). Etkileşimli parçalar kendi dosyalarında "use client" ile işaretli. */
export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <Spaces />
        {/* PlanProvider: Paketler'deki seçim, teklif formundaki "Paket" alanını doldurur */}
        <PlanProvider>
          <Packages />
          <Testimonials />
          <Faq />
          <Contact />
        </PlanProvider>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}

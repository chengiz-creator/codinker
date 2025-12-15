import { LightningFastSection } from "../components/feature-section/LightningFastSection";
import { SecureCloudSection } from "../components/feature-section/SecureCloudSection";
import Hero from "../components/hero/Hero";
import Header from "../components/Header/Header";

// import ServicesPage from "./ServicesPage";
import TrustedBy from "../components/hero/TrustedBy";
import PricingPage from "./PricingPage";
import { FaWhatsapp } from "react-icons/fa";

export default function HeroPage() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <Hero />
      <TrustedBy />
      <LightningFastSection />
      {/* <ServicesSection /> */}
      <SecureCloudSection />
      {/* <ServicesPage /> */}
      <PricingPage />
      <div className="fixed bottom-6 right-6 z-50">
        <FaWhatsapp
          size={40}
          color="#25D366" // WhatsApp green color
          onClick={() => window.open("https://wa.me/+919403113656", "_blank")}
          className="cursor-pointer hover:scale-110 transition-transform"
        />
      </div>
    </div>
  );
}

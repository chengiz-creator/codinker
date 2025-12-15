// import CloudServicesSection from "../components/services/CloudServicesSection";

// export default function ServicesPage() {
//   return (
//     <div>
//       <CloudServicesSection />
//     </div>
//   );
// }

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import CloudComputing from "../components/services/CloudComputing";
import GetStarted from "../components/services/GetStarted";
import MobileAppDevelopment from "../components/services/MobileAppDevelopment";
import ServiceHero from "../components/services/ServiceHero";
import SoftwareDevelopment from "../components/services/SoftwareDevelopment";
import WebsiteDevelopment from "../components/services/WebsiteDevelopment";
import WhyChooseUs from "../components/services/WhyChooseUs";
import Footer from "../components/footer/Footer";
import Header from "../components/Header/Header";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-black">
      <Header />

      <div className="pt-24 pb-16 relative">
        {/* Gradient Background */}
        <div
          className="absolute inset-0 z-0"
          style={{
            background: `
              radial-gradient(circle at 30% 30%, rgba(60, 239, 255, 0.15), transparent 60%),
              radial-gradient(circle at 70% 70%, rgba(106, 60, 239, 0.15), transparent 40%)
            `,
          }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-500/20 to-secondary-500/20 px-4 py-1.5 rounded-full mb-4"
            >
              <Sparkles className="h-4 w-4 text-primary-500" />
              <h2 className="text-base font-semibold leading-7 bg-gradient-to-r from-primary-500 to-secondary-500 text-transparent bg-clip-text">
                Our Services
              </h2>
            </motion.div>

            <motion.h1
              className="text-4xl md:text-5xl font-bold mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              Enterprise-Grade{" "}
              <span className="bg-gradient-to-r from-primary-500 to-secondary-500 text-transparent bg-clip-text">
                Solutions
              </span>
            </motion.h1>

            <motion.p
              className="text-gray-300 max-w-2xl mx-auto text-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              At Codinker, we provide end-to-end IT infrastructure, cloud
              computing, and digital transformation services to help businesses
              scale efficiently.
            </motion.p>
          </motion.div>
        </div>

        <ServiceHero />
        <CloudComputing />
        <SoftwareDevelopment />
        <WebsiteDevelopment />
        <MobileAppDevelopment />
        {/* <WebHosting /> */}
        {/* <StorageBackup /> */}
        <WhyChooseUs />
        <GetStarted />
      </div>

      <Footer />
    </div>
  );
}

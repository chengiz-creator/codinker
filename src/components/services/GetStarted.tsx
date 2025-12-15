"use client";

import { motion } from "framer-motion";
import { Mail, Phone, ChevronRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export default function GetStarted() {
  const handleContactClick = (type: string) => {
    switch (type) {
      case "phone":
        window.location.href = "tel:+919403113656";
        break;
      case "whatsapp":
        window.open("https://wa.me/+919403113656", "_blank");
        break;
      case "email":
        window.location.href = "mailto:thecodinker@gmail.com";
        break;
      default:
        console.error("Invalid contact type");
    }
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <motion.div
        className="bg-gradient-to-r from-primary-500/10 to-secondary-500/10 rounded-3xl border border-gray-800 p-8 md:p-12"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <motion.h2
              className="text-3xl md:text-4xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              Get Started{" "}
              <span className="bg-gradient-to-r from-primary-500 to-secondary-500 text-transparent bg-clip-text">
                Today!
              </span>
            </motion.h2>

            <motion.p
              className="text-gray-300 mb-8 text-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Whether you need Azure cloud services, website development, mobile
              apps, or custom software, Codinker delivers reliable, secure, and
              high-performance solutions tailored to your needs.
            </motion.p>

            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="flex items-center gap-3 cursor-pointer group"
                onClick={() => handleContactClick("phone")}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="p-2 bg-primary-500/20 rounded-full group-hover:bg-primary-500/30 transition-colors">
                  <Phone className="h-5 w-5 text-primary-500" />
                </div>
                <span className="text-white group-hover:text-primary-500 transition-colors">
                  +91 9403113656
                </span>
              </motion.div>

              <motion.div
                className="flex items-center gap-3 cursor-pointer group"
                onClick={() => handleContactClick("whatsapp")}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="p-2 bg-primary-500/20 rounded-full group-hover:bg-primary-500/30 transition-colors">
                  <FaWhatsapp className="h-5 w-5 text-primary-500" />
                </div>
                <span className="text-white group-hover:text-primary-500 transition-colors">
                  WhatsApp Us
                </span>
              </motion.div>

              <motion.div
                className="flex items-center gap-3 cursor-pointer group"
                onClick={() => handleContactClick("email")}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="p-2 bg-primary-500/20 rounded-full group-hover:bg-primary-500/30 transition-colors">
                  <Mail className="h-5 w-5 text-primary-500" />
                </div>
                <span className="text-white group-hover:text-primary-500 transition-colors">
                  thecodinker@gmail.com
                </span>
              </motion.div>
            </motion.div>
          </div>

          <motion.div
          
            className="flex flex-col items-center justify-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold mb-2">
                Request a Free Consultation
              </h3>
              <p className="text-gray-300">Let's discuss your project!</p>
            </div>

            <motion.a
              className="flex flex-col sm:flex-row gap-4 w-full justify-center"
              href="tel:+919403113656"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              viewport={{ once: true }}
            >
              <motion.button
                onClick={() => handleContactClick("phone")}
                className="px-8 py-3 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 text-black font-medium shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2"
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 15px rgba(60, 239, 255, 0.5)",
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Phone className="h-4 w-4" />
                Call Now
                <ChevronRight className="h-4 w-4" />
              </motion.button>

              <motion.button
                onClick={() => window.open("https://wa.me/919403113656", "_blank")}
                className="px-8 py-3 rounded-full bg-transparent border-2 border-primary-500 text-white font-medium hover:bg-primary-500/20 transition-all duration-300 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaWhatsapp className="h-4 w-4" />
                WhatsApp
                <ChevronRight className="h-4 w-4" />
              </motion.button>
            </motion.a>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

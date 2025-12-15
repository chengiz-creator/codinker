"use client";

import { motion } from "framer-motion";
import { Server, Globe, Code, Database } from "lucide-react";
import { Phone, ChevronRight } from "lucide-react";

export default function ServiceHero() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <motion.div
        className="grid md:grid-cols-2 gap-12 items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            End-to-End Solutions for{" "}
            <span className="bg-gradient-to-r from-primary-500 to-secondary-500 text-transparent bg-clip-text">
              Digital Transformation
            </span>
          </h2>

          <p className="text-gray-300 mb-8 text-lg">
            From secure web hosting to Azure-powered cloud solutions, custom
            software development, website development, and mobile app
            innovation, we deliver high-performance, cost-effective, and
            scalable technology services.
          </p>

          <motion.a
            onClick={() => window.location.href = "tel:+919403113656"}
            href="tel:+919403113656"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 text-black font-medium"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 15px rgba(60, 239, 255, 0.3)",
            }}
            whileTap={{ scale: 0.95 }}
          >
            <Phone className="h-4 w-4" />
            Get in Touch
            <ChevronRight className="h-4 w-4" />
          </motion.a>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 gap-6"
        >
          {[
            {
              icon: <Server className="h-8 w-8 text-primary-500" />,
              title: "Cloud Computing",
              description:
                "Azure-powered cloud solutions for scalable infrastructure",
            },
            {
              icon: <Database className="h-8 w-8 text-primary-500" />,
              title: "Web Hosting",
              description: "Fast, secure, and reliable hosting for businesses",
            },
            {
              icon: <Globe className="h-8 w-8 text-primary-500" />,
              title: "Web Development",
              description:
                "Responsive, user-centric websites tailored to your brand",
            },
            {
              icon: <Code className="h-8 w-8 text-primary-500" />,
              title: "Mobile Apps",
              description: "Native and cross-platform apps that engage users",
            },
          ].map((service, index) => (
            <motion.div
              key={index}
              variants={item}
              whileHover={{
                y: -10,
                boxShadow: "0 0 20px rgba(60, 239, 255, 0.2)",
              }}
              className="bg-[#0f0f13] border border-gray-800 rounded-xl p-6 flex flex-col items-center text-center transition-all duration-300"
            >
              <div className="p-3 bg-gradient-to-r from-primary-500/20 to-secondary-500/20 rounded-full mb-4">
                {service.icon}
              </div>
              <h3 className="text-lg font-bold mb-2">{service.title}</h3>
              <p className="text-gray-300 text-sm">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

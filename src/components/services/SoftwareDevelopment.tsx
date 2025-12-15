"use client";

import { motion } from "framer-motion";
import {
  Code,
  Smartphone,
  ShoppingCart,
  BarChart,
  Database,
  Layers,
  Check,
} from "lucide-react";

export default function SoftwareDevelopment() {
  const services = [
    {
      title: "Custom Web Development",
      description: "PHP, Node.js, Python, .NET",
      icon: <Code className="h-10 w-10 text-primary-500" />,
      features: [
        "Scalable web applications",
        "Custom CMS development",
        "API development",
        "Database integration",
      ],
    },
    {
      title: "Mobile App Development",
      description: "iOS, Android, Cross-Platform",
      icon: <Smartphone className="h-10 w-10 text-primary-500" />,
      features: [
        "Native mobile apps",
        "Cross-platform solutions",
        "App performance optimization",
        "Mobile backend services",
      ],
    },
    {
      title: "E-Commerce Solutions",
      description: "Shopify, Magento, WooCommerce",
      icon: <ShoppingCart className="h-10 w-10 text-primary-500" />,
      features: [
        "Custom shopping experiences",
        "Payment gateway integration",
        "Inventory management",
        "Customer loyalty systems",
      ],
    },
    {
      title: "Enterprise Software",
      description: "ERP, CRM, SaaS Platforms",
      icon: <BarChart className="h-10 w-10 text-primary-500" />,
      features: [
        "Business process automation",
        "Custom ERP solutions",
        "CRM implementation",
        "SaaS application development",
      ],
    },
    {
      title: "API & Microservices",
      description: "Scalable backend systems",
      icon: <Database className="h-10 w-10 text-primary-500" />,
      features: [
        "RESTful API development",
        "Microservices architecture",
        "Service integration",
        "API gateway implementation",
      ],
    },
    {
      title: "DevOps & CI/CD",
      description: "Streamlined development workflows",
      icon: <Layers className="h-10 w-10 text-primary-500" />,
      features: [
        "Continuous integration",
        "Continuous deployment",
        "Infrastructure as code",
        "Automated testing",
      ],
    },
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-500/20 to-secondary-500/20 px-4 py-1.5 rounded-full mb-4"
        >
          <Code className="h-4 w-4 text-primary-500" />
          <h2 className="text-base font-semibold leading-7 bg-gradient-to-r from-primary-500 to-secondary-500 text-transparent bg-clip-text">
            Transform Your Vision
          </h2>
        </motion.div>

        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <span className="bg-gradient-to-r from-primary-500 to-secondary-500 text-transparent bg-clip-text">
            Application & Software
          </span>{" "}
          Development
        </motion.h2>
        <motion.p
          className="text-gray-300 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Transform your vision into a powerful digital product with our
          comprehensive software development services.
        </motion.p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true, margin: "-100px" }}
            whileHover={{
              y: -10,
              boxShadow: "0 0 25px rgba(60, 239, 255, 0.2)",
            }}
            className="bg-[#0f0f13] border border-gray-800 rounded-2xl overflow-hidden transition-all duration-300"
          >
            <div className="p-8">
              <div className="p-4 bg-gradient-to-r from-primary-500/20 to-secondary-500/20 rounded-full w-20 h-20 flex items-center justify-center mb-6">
                {service.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-300 mb-6">{service.description}</p>

              <ul className="space-y-3">
                {service.features.map((feature, idx) => (
                  <motion.li
                    key={idx}
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 + idx * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex-shrink-0 h-6 w-6 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 flex items-center justify-center mt-0.5">
                      <Check
                        className="h-4 w-4 text-black"
                        aria-hidden="true"
                      />
                    </div>
                    <span className="text-gray-200">{feature}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import {
  Layout,
  Code,
  ShoppingCart,
  FileCode,
  Smartphone,
  Wrench,
} from "lucide-react";
import ServiceCard from "./ServiceCard";

export default function WebsiteDevelopment() {
  const services = [
    {
      title: "Custom Website Design",
      description: "Unique layouts reflecting your brand identity",
      icon: <Layout className="h-8 w-8 text-primary-500" />,
      features: [
        "Responsive design for all devices",
        "Brand-aligned visual elements",
        "User experience optimization",
        "Custom animations and interactions",
      ],
    },
    {
      title: "Frontend & Backend Development",
      description: "HTML5, CSS3, JavaScript, React, Angular",
      icon: <Code className="h-8 w-8 text-primary-500" />,
      features: [
        "Modern frontend frameworks",
        "Robust backend architecture",
        "API development and integration",
        "Performance optimization",
      ],
    },
    {
      title: "E-Commerce Platforms",
      description: "Shopify, WooCommerce, Magento integrations",
      icon: <ShoppingCart className="h-8 w-8 text-primary-500" />,
      features: [
        "Secure payment gateway integration",
        "Inventory management systems",
        "Customer account portals",
        "Order processing automation",
      ],
    },
    {
      title: "CMS Solutions",
      description: "WordPress, Drupal, Joomla customization",
      icon: <FileCode className="h-8 w-8 text-primary-500" />,
      features: [
        "Custom theme development",
        "Plugin customization",
        "Content migration",
        "SEO optimization",
      ],
    },
    {
      title: "Progressive Web Apps",
      description: "Offline-capable web experiences",
      icon: <Smartphone className="h-8 w-8 text-primary-500" />,
      features: [
        "Offline functionality",
        "App-like experience",
        "Push notifications",
        "Fast loading speeds",
      ],
    },
    {
      title: "Website Maintenance & Support",
      description: "Regular updates and security patches",
      icon: <Wrench className="h-8 w-8 text-primary-500" />,
      features: [
        "Security monitoring",
        "Performance optimization",
        "Content updates",
        "Technical support",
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
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <span className="bg-gradient-to-r from-primary-500 to-secondary-500 text-transparent bg-clip-text">
            Website Development
          </span>{" "}
          Services
        </motion.h2>
        <motion.p
          className="text-gray-300 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Craft responsive, user-centric websites tailored to your brand with
          our comprehensive web development services.
        </motion.p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <ServiceCard
            key={index}
            title={service.title}
            description={service.description}
            features={service.features}
            icon={service.icon}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}

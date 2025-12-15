"use client";

import { motion } from "framer-motion";
import {
  Smartphone,
  Layers,
  Palette,
  Link2,
  BarChart3,
  RefreshCw,
} from "lucide-react";
import ServiceCard from "./ServiceCard";

export default function MobileAppDevelopment() {
  const services = [
    {
      title: "iOS & Android Development",
      description: "Swift, Kotlin, Java",
      icon: <Smartphone className="h-8 w-8 text-primary-500" />,
      features: [
        "Native app development",
        "Platform-specific optimizations",
        "App Store & Play Store submission",
        "Version management",
      ],
    },
    {
      title: "Cross-Platform Solutions",
      description: "Flutter, React Native, Xamarin",
      icon: <Layers className="h-8 w-8 text-primary-500" />,
      features: [
        "Code once, deploy everywhere",
        "Consistent user experience",
        "Faster development cycles",
        "Cost-effective solutions",
      ],
    },
    {
      title: "UI/UX Design",
      description: "Intuitive and visually appealing interfaces",
      icon: <Palette className="h-8 w-8 text-primary-500" />,
      features: [
        "User-centered design approach",
        "Interactive prototyping",
        "Usability testing",
        "Design system creation",
      ],
    },
    {
      title: "API Integration",
      description: "Seamless backend connectivity",
      icon: <Link2 className="h-8 w-8 text-primary-500" />,
      features: [
        "RESTful API integration",
        "GraphQL implementation",
        "Third-party service connections",
        "Real-time data synchronization",
      ],
    },
    {
      title: "App Store Optimization",
      description: "Maximize visibility and downloads",
      icon: <BarChart3 className="h-8 w-8 text-primary-500" />,
      features: [
        "Keyword optimization",
        "Conversion rate optimization",
        "Rating & review management",
        "Competitive analysis",
      ],
    },
    {
      title: "Post-Launch Support",
      description: "Updates and performance monitoring",
      icon: <RefreshCw className="h-8 w-8 text-primary-500" />,
      features: [
        "Bug fixes and updates",
        "Performance monitoring",
        "User feedback implementation",
        "New feature development",
      ],
    },
  ];

  return (
    <div className="container mx-auto px-4 py-16 bg-[#050505]">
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
            Mobile App Development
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
          Build native and cross-platform apps that engage users and deliver
          exceptional mobile experiences.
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

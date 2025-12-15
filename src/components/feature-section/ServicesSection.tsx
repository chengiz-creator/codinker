// src/components/services/ServicesSection.tsx
import React from "react";
import { motion } from "framer-motion";
import { Cloud, Code, Server, Database } from "lucide-react";

const services = [
  {
    title: "Cloud Hosting",
    description:
      "Scalable and secure cloud hosting solutions for your applications.",
    icon: <Cloud className="h-12 w-12 text-primary-500" aria-hidden="true" />,
  },
  {
    title: "Web Development",
    description: "Custom web development to bring your ideas to life.",
    icon: <Code className="h-12 w-12 text-primary-500" aria-hidden="true" />,
  },
  {
    title: "DevOps Services",
    description: "Streamline your workflows with expert DevOps solutions.",
    icon: <Server className="h-12 w-12 text-primary-500" aria-hidden="true" />,
  },
  {
    title: "Database Management",
    description:
      "Efficient and reliable database solutions for your data needs.",
    icon: (
      <Database className="h-12 w-12 text-primary-500" aria-hidden="true" />
    ),
  },
];

// Animation variants for staggered card entrance
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const ServicesSection: React.FC = () => {
  return (
    <section className="relative py-20 bg-black">
      {/* Subtle background gradient */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: `
            radial-gradient(circle at 50% 50%, rgba(60, 239, 255, 0.1), transparent 60%),
            radial-gradient(circle at 80% 20%, rgba(106, 60, 239, 0.1), transparent 40%)
          `,
        }}
      />
      <div className="container mx-auto px-4 relative z-10">
        {/* Gradient heading matching existing design */}
        <h2 className="text-4xl md:text-6xl font-bold text-center mb-12 bg-gradient-to-r from-primary-500 to-secondary-500 text-transparent bg-clip-text font-title">
          Our Services
        </h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-700 hover:border-primary-500"
              variants={cardVariants}
              whileHover={{ scale: 1.05 }}
            >
              <div className="mb-4">{service.icon}</div>
              <h3 className="text-2xl font-semibold mb-2 text-white">
                {service.title}
              </h3>
              <p className="text-gray-300">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;

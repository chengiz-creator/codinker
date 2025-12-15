"use client";

import { motion } from "framer-motion";
import { Award, Clock, DollarSign, Shield, Scale, Zap } from "lucide-react";

export default function WhyChooseUs() {
  const reasons = [
    {
      title: "Microsoft Azure Certified Experts",
      description: "Deep expertise in cloud and development",
      icon: <Award className="h-8 w-8 text-primary-500" />,
    },
    {
      title: "24/7 Proactive Monitoring & Support",
      description: "Minimize disruptions with round-the-clock monitoring",
      icon: <Clock className="h-8 w-8 text-primary-500" />,
    },
    {
      title: "Cost-Optimized Deployments",
      description: "Right-sized infrastructure and development",
      icon: <DollarSign className="h-8 w-8 text-primary-500" />,
    },
    {
      title: "Security & Compliance",
      description: "Enterprise-grade encryption and audits",
      icon: <Shield className="h-8 w-8 text-primary-500" />,
    },
    {
      title: "Scalability & High Availability",
      description: "Grow seamlessly with demand",
      icon: <Scale className="h-8 w-8 text-primary-500" />,
    },
    {
      title: "Performance Optimization",
      description: "Fast, responsive applications and infrastructure",
      icon: <Zap className="h-8 w-8 text-primary-500" />,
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
          <Award className="h-4 w-4 text-primary-500" />
          <h2 className="text-base font-semibold leading-7 bg-gradient-to-r from-primary-500 to-secondary-500 text-transparent bg-clip-text">
            Our Advantages
          </h2>
        </motion.div>

        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
        >
          Why Partner With{" "}
          <span className="bg-gradient-to-r from-primary-500 to-secondary-500 text-transparent bg-clip-text">
            Codinker
          </span>
        </motion.h2>
        <motion.p
          className="text-gray-300 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          We deliver reliable, secure, and high-performance solutions tailored
          to your needs.
        </motion.p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {reasons.map((reason, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true, margin: "-100px" }}
            whileHover={{
              y: -10,
              boxShadow: "0 0 15px rgba(60, 239, 255, 0.2)",
            }}
            className="bg-[#0f0f13] border border-gray-800 rounded-xl p-6 transition-all duration-300"
          >
            <div className="p-3 bg-gradient-to-r from-primary-500/20 to-secondary-500/20 rounded-full w-14 h-14 flex items-center justify-center mb-6">
              {reason.icon}
            </div>
            <h3 className="text-xl font-bold mb-3">{reason.title}</h3>
            <p className="text-gray-300">{reason.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

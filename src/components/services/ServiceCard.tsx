"use client";

import type React from "react";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  features: string[];
  icon: React.ReactNode;
  index: number;
}

export default function ServiceCard({
  title,
  description,
  features,
  icon,
  index,
}: ServiceCardProps) {
  return (
    <motion.div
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
        <div className="p-4 bg-gradient-to-r from-primary-500/20 to-secondary-500/20 rounded-full w-16 h-16 flex items-center justify-center mb-6">
          {icon}
        </div>

        <h3 className="text-2xl font-bold mb-4">{title}</h3>
        <p className="text-gray-300 mb-6">{description}</p>

        <ul className="space-y-3">
          {features.map((feature, idx) => (
            <motion.li
              key={idx}
              className="flex items-start gap-3"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.1 + idx * 0.05 }}
              viewport={{ once: true }}
            >
              <div className="flex-shrink-0 h-6 w-6 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 flex items-center justify-center mt-0.5">
                <Check className="h-4 w-4 text-black" aria-hidden="true" />
              </div>
              <span className="text-gray-200">{feature}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

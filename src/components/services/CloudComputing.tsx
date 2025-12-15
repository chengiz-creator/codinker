"use client"

import { motion } from "framer-motion"
import { Cloud, Server, Database, HardDrive, Cpu, GitBranch } from "lucide-react"
import ServiceCard from "./ServiceCard"

export default function CloudComputing() {
  const services = [
    {
      title: "Azure Virtual Machines",
      description: "Deploy scalable Windows/Linux cloud servers",
      icon: <Server className="h-8 w-8 text-primary-500" />,
      features: [
        "Scalable compute resources",
        "Windows & Linux support",
        "High availability configurations",
        "Automated deployment",
      ],
    },
    {
      title: "Azure App Services",
      description: "Build and host web apps & APIs with ease",
      icon: <Cloud className="h-8 w-8 text-primary-500" />,
      features: [
        "Managed hosting platform",
        "Auto-scaling capabilities",
        "Continuous deployment",
        "Built-in authentication",
      ],
    },
    {
      title: "Azure Kubernetes Service",
      description: "Managed container orchestration",
      icon: <GitBranch className="h-8 w-8 text-primary-500" />,
      features: [
        "Container orchestration",
        "Microservices architecture",
        "Automated scaling",
        "Self-healing infrastructure",
      ],
    },
    {
      title: "Azure SQL Database",
      description: "Fully managed relational cloud database",
      icon: <Database className="h-8 w-8 text-primary-500" />,
      features: ["Managed SQL instances", "Automatic backups", "High availability", "Advanced security features"],
    },
    {
      title: "Azure Blob Storage",
      description: "Secure, scalable cloud object storage",
      icon: <HardDrive className="h-8 w-8 text-primary-500" />,
      features: [
        "Unlimited storage capacity",
        "Tiered storage options",
        "Content delivery integration",
        "Data lifecycle management",
      ],
    },
    {
      title: "Azure AI & Machine Learning",
      description: "AI-driven business intelligence solutions",
      icon: <Cpu className="h-8 w-8 text-primary-500" />,
      features: [
        "Cognitive services",
        "Machine learning models",
        "Natural language processing",
        "Computer vision capabilities",
      ],
    },
  ]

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
            Cloud Computing
          </span>{" "}
          & Infrastructure
        </motion.h2>
        <motion.p
          className="text-gray-300 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Leverage the power of Microsoft Azure with our expert-managed cloud solutions for scalable, secure
          infrastructure.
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

      <motion.div
        className="mt-16 p-8 bg-gradient-to-r from-primary-500/10 to-secondary-500/10 rounded-2xl border border-gray-800"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        viewport={{ once: true }}
      >
        <h3 className="text-2xl font-bold mb-6">Multi-Cloud & Hybrid Solutions</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "AWS & Google Cloud Integration",
              description: "Cross-platform cloud strategies for optimal resource utilization",
            },
            {
              title: "Private Cloud Deployment",
              description: "Dedicated on-premise or hosted cloud infrastructure for maximum control",
            },
            {
              title: "Cloud Migration Services",
              description: "Smooth transition to the cloud with minimal disruption to operations",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="bg-[#0a0a0e] p-6 rounded-xl border border-gray-800"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <h4 className="text-lg font-bold mb-3">{item.title}</h4>
              <p className="text-gray-300">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

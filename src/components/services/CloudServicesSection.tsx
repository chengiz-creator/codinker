// src/components/services/CloudServicesSection.tsx
import React from "react";
import { motion } from "framer-motion";
import videoSrc from "../../assets/video/codinker-cloud-1.mp4"; // Ensure this video exists

const cloudFeatures = [
  { text: "Scalability", x: "20%", y: "20%", color: "#CCC6EC", blur: "2px" },
  { text: "Security", x: "70%", y: "25%", color: "#CCC6EC", blur: "2px" },
  { text: "Performance", x: "15%", y: "70%", color: "#A0AEC0", blur: "0" },
  { text: "Reliability", x: "65%", y: "75%", color: "#A0AEC0", blur: "0" },
];

// Animation variants for entrance and continuous pulse
const textVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 0.8,
    scale: [1, 1.05, 1], // Subtle pulse effect
    transition: {
      opacity: { duration: 0.5 }, // Fade-in once
      scale: {
        duration: 2, // Pulse cycle duration
        repeat: Infinity, // Loop forever
        ease: "easeInOut", // Smooth scaling
      },
    },
  },
};

const CloudServicesSection: React.FC = () => {
  return (
    <section className="relative py-20 bg-black overflow-hidden">
      {/* Background Gradient */}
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
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Heading */}
          <h2 className="text-4xl md:text-6xl font-bold text-center mb-6 bg-gradient-to-r from-primary-500 to-secondary-500 text-transparent bg-clip-text font-title">
            Empower Your Business <br /> with Cloud Solutions
          </h2>

          {/* Description */}
          <p className="text-lg text-gray-300 text-center max-w-2xl mx-auto mb-12">
            <span className="font-medium text-gray-100">
              Codinker Cloud Services
            </span>{" "}
            deliver unparalleled scalability, security, and performance for your
            modern applications.
          </p>

          {/* Video Container */}
          <div className="relative w-full max-w-4xl mx-auto aspect-[16/9] rounded-2xl overflow-hidden border border-gray-800">
            <video
              className="w-full h-full object-cover"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src={videoSrc} type="video/mp4" />
            </video>

            {/* Overlay for Readability */}
            <div className="absolute inset-0 bg-black opacity-30 [mask-image:radial-gradient(120%_120%_at_50%_50%,black_70%,transparent_90%)]"></div>

            {/* Dynamic Feature Labels */}
            {cloudFeatures.map((feature, index) => (
              <motion.div
                key={index}
                className="absolute text-xl font-medium uppercase cursor-pointer"
                style={{
                  left: feature.x,
                  top: feature.y,
                  color: feature.color,
                  filter: `blur(${feature.blur})`,
                }}
                initial="hidden"
                animate="visible"
                variants={textVariants}
                whileHover={{
                  scale: 1.1, // Scale up on hover
                  opacity: 1, // Fully opaque
                  color: "#FFFFFF", // Bright white
                  textShadow: "0 0 8px rgba(255,255,255,0.8)", // Glow effect
                  filter: "blur(0px)", // Remove blur
                }}
                transition={{ delay: index * 0.2 }} // Staggered entrance
              >
                {feature.text}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CloudServicesSection;

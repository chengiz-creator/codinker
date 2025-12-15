import React from "react";
import { motion } from "framer-motion";
import videoSrc from "../../assets/video/codinker-cloud.mp4";
// Optional: Import a poster image if available
// import posterImage from "../../assets/images/secure-cloud-poster.jpg";

export const SecureCloudSection: React.FC = () => {
  return (
    <motion.div
      className="relative mx-auto max-w-[960px] p-8 bg-black rounded-2xl border border-gray-800 shadow-4xl text-center"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      {/* Heading */}
      <h2 className="block mx-auto w-full bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent font-title font-medium leading-tight tracking-tight pb-6 text-[32px] sm:text-[48px] md:text-[60px] lg:text-[72px] xl:text-[96px]">
        Secure Your Applications
      </h2>

      {/* Text Content */}
      <p className="max-w-[288px] font-light tracking-tight text-gray-300 xl:max-w-[250px] lg:max-w-[250px] sm:max-w-[212px] sm:text-[15px] mx-auto">
        <span className="font-medium text-gray-100">Codinker Security</span>,
        protecting your data and applications with industry-leading standards.
      </p>

      {/* Media Container */}
      <div className="relative w-full aspect-[1.181818] mx-auto mb-6 mt-8 rounded-2xl overflow-hidden border border-gray-800">
        <div className="absolute inset-0 overflow-hidden [mask-image:radial-gradient(120%_120%_at_45%_-10%,black_77%,transparent_90%)]">
          <video
            className="w-full h-full object-cover"
            autoPlay
            loop
            playsInline
            muted
            src={videoSrc}
            // src="https://bjzudjfrysxzcnslqhsc.supabase.co/storage/v1/object/sign/codinker/codinker-cloud.mp4?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InN0b3JhZ2UtdXJsLXNpZ25pbmcta2V5XzBlZjM5ZjZjLWQ3OGItNDEwOC1hMjRmLTlkMDA0YWQ4NWI4OSJ9.eyJ1cmwiOiJjb2Rpbmtlci9jb2Rpbmtlci1jbG91ZC5tcDQiLCJpYXQiOjE3NDQ1MDQ2MjcsImV4cCI6MTc3NjA0MDYyN30.WyfbunS8hPUgbk1PDLWAkDTiLBUZGuZ4R97pI0CzexM"
            // Optional: Add poster if you have an image
            // poster={posterImage}
          />
        </div>
      </div>

      {/* Additional Verbose Content */}
      <div className="mt-8 max-w-[600px] mx-auto">
        <ul className="list-disc list-inside text-left text-gray-300 space-y-2">
          {[
            "End-to-end encryption for all data",
            "Advanced access controls and permissions",
            "Scalable cloud infrastructure",
            "Automated backups and disaster recovery",
            "24/7 monitoring and support",
          ].map((item, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              {item}
            </motion.li>
          ))}
        </ul>
        <a
          href="/security"
          className="mt-6 inline-block px-6 py-2 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-full font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg"
        >
          Explore Our Cloud Solutions
        </a>
      </div>
    </motion.div>
  );
};
